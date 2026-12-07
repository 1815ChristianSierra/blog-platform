import fs from "fs";
import path from "path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { UPLOADS_DIR } from "../../src/config/uploads.js";
import { bearer, crearUsuario, limpiarBD, obtenerToken } from "../helpers.js";

const PNG = Buffer.from("89504e470d0a1a0a", "hex");
const enDisco = (media) => fs.existsSync(path.join(UPLOADS_DIR, path.basename(media.filePath)));
const enBD = (media) => prisma.media.findUnique({ where: { id: media.id } });

describe("imagen destacada: limpieza de archivos", () => {
  let token;

  beforeAll(async () => {
    await limpiarBD();
    const editor = await crearUsuario("editor");
    token = await obtenerToken(app, editor.email);
  });

  afterAll(async () => {
    await limpiarBD();
    fs.rmSync(UPLOADS_DIR, { recursive: true, force: true });
    await prisma.$disconnect();
  });

  const cuerpo = (titulo, featuredImage) => ({
    title: titulo,
    content: "Contenido",
    status: "published",
    ...(featuredImage !== undefined && { featuredImage }),
  });

  // Sube una imagen al post por la API
  async function subir(postId) {
    const res = await request(app)
      .post("/media")
      .set(bearer(token))
      .field("postId", String(postId))
      .attach("file", PNG, { filename: "a.png", contentType: "image/png" });
    expect(res.status).toBe(201);
    return res.body.data;
  }

  // Crea un post con una imagen subida y marcada como destacada
  async function postConImagen(titulo) {
    const creado = await request(app).post("/posts").set(bearer(token)).send(cuerpo(titulo));
    const id = creado.body.data.id;
    const media = await subir(id);
    await request(app).put(`/posts/${id}`).set(bearer(token)).send(cuerpo(titulo, media.filePath));
    return { id, media };
  }

  it("al cambiar la imagen destacada se borra la anterior (registro y archivo)", async () => {
    const { id, media: anterior } = await postConImagen("Cambio de imagen");
    const nueva = await subir(id);

    const res = await request(app)
      .put(`/posts/${id}`)
      .set(bearer(token))
      .send(cuerpo("Cambio de imagen", nueva.filePath));
    expect(res.status).toBe(200);

    expect(await enBD(anterior)).toBeNull();
    expect(enDisco(anterior)).toBe(false);
    expect(await enBD(nueva)).not.toBeNull();
    expect(enDisco(nueva)).toBe(true);
  });

  it("al quitar la imagen destacada se borran el registro y el archivo", async () => {
    const { id, media } = await postConImagen("Quitar imagen");

    const res = await request(app)
      .put(`/posts/${id}`)
      .set(bearer(token))
      .send(cuerpo("Quitar imagen", ""));
    expect(res.status).toBe(200);

    const post = await prisma.post.findUnique({ where: { id } });
    expect(post.featuredImage).toBeNull();
    expect(await enBD(media)).toBeNull();
    expect(enDisco(media)).toBe(false);
  });

  it("si la imagen destacada no cambia, se conserva", async () => {
    const { id, media } = await postConImagen("Imagen intacta");

    // Sin enviar featuredImage el post conserva la anterior
    const sinCampo = await request(app).put(`/posts/${id}`).set(bearer(token)).send(cuerpo("Imagen intacta"));
    expect(sinCampo.status).toBe(200);

    // Enviando la misma ruta tampoco se borra nada
    const igual = await request(app)
      .put(`/posts/${id}`)
      .set(bearer(token))
      .send(cuerpo("Imagen intacta", media.filePath));
    expect(igual.status).toBe(200);

    expect(await enBD(media)).not.toBeNull();
    expect(enDisco(media)).toBe(true);
  });

  it("un archivo sin post no se toca al cambiar la imagen de otro post", async () => {
    const { id, media } = await postConImagen("Con otro post");
    const suelto = await request(app)
      .post("/media")
      .set(bearer(token))
      .attach("file", PNG, { filename: "s.png", contentType: "image/png" });
    expect(suelto.status).toBe(201);

    await request(app).put(`/posts/${id}`).set(bearer(token)).send(cuerpo("Con otro post", ""));

    expect(enDisco(media)).toBe(false);
    expect(enDisco(suelto.body.data)).toBe(true);
  });

  it("al eliminar un post también se borran sus archivos del disco", async () => {
    const { id, media } = await postConImagen("Eliminar con archivos");
    const extra = await subir(id);

    const res = await request(app).delete(`/posts/${id}`).set(bearer(token));
    expect(res.status).toBe(200);

    expect(await enBD(media)).toBeNull();
    expect(await enBD(extra)).toBeNull();
    expect(enDisco(media)).toBe(false);
    expect(enDisco(extra)).toBe(false);
  });

  it("si falla la limpieza, la actualización igual responde 200", async () => {
    const { id, media } = await postConImagen("Falla la limpieza");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(prisma.media, "deleteMany").mockRejectedValueOnce(new Error("fallo simulado"));

    const res = await request(app)
      .put(`/posts/${id}`)
      .set(bearer(token))
      .send(cuerpo("Falla la limpieza", ""));
    expect(res.status).toBe(200);

    const post = await prisma.post.findUnique({ where: { id } });
    expect(post.featuredImage).toBeNull();
    expect(console.error).toHaveBeenCalled();
    expect(enDisco(media)).toBe(true);

    vi.restoreAllMocks();
  });
});