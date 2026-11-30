import fs from "fs";
import path from "path";
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { UPLOADS_DIR } from "../../src/config/uploads.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer } from "../helpers.js";

const PNG = Buffer.from("89504e470d0a1a0a", "hex");
const archivosEnDisco = () => fs.readdirSync(UPLOADS_DIR).length;

describe("media", () => {
  let tAdmin;
  let tEditorA;
  let tEditorB;
  let tLector;
  let postA;
  let postVacio;
  let subido; // archivo subido al post de editorA
  let huerfano; // archivo sin post

  beforeAll(async () => {
    await limpiarBD();
    const admin = await crearUsuario("admin");
    const editorA = await crearUsuario("editor");
    const editorB = await crearUsuario("editor");
    const lector = await crearUsuario("user");

    tAdmin = await obtenerToken(app, admin.email);
    tEditorA = await obtenerToken(app, editorA.email);
    tEditorB = await obtenerToken(app, editorB.email);
    tLector = await obtenerToken(app, lector.email);

    const base = {
      userId: editorA.id,
      content: "Contenido",
      summary: "Resumen",
      status: "draft",
    };
    postA = await prisma.post.create({ data: { ...base, title: "Post A", slug: "post-a" } });
    postVacio = await prisma.post.create({ data: { ...base, title: "Post Vacío", slug: "post-vacio" } });
  });

  afterAll(async () => {
    await limpiarBD();
    await prisma.$disconnect();
    fs.rmSync(UPLOADS_DIR, { recursive: true, force: true });
  });

  it("subir sin token responde 401 y como lector 403", async () => {
    expect((await request(app).post("/media")).status).toBe(401);
    expect((await request(app).post("/media").set(bearer(tLector))).status).toBe(403);
  });

  it("subir sin archivo responde 400", async () => {
    const res = await request(app).post("/media").set(bearer(tEditorA));
    expect(res.status).toBe(400);
  });

  it("un tipo no permitido responde 400", async () => {
    const res = await request(app)
      .post("/media")
      .set(bearer(tEditorA))
      .attach("file", Buffer.from("hola"), { filename: "nota.txt", contentType: "text/plain" });
    expect(res.status).toBe(400);
    expect(res.body.message).toContain("Tipo de archivo no permitido");
  });

  it("un archivo de más de 10 MB responde 400", async () => {
    const grande = Buffer.alloc(10 * 1024 * 1024 + 1);
    const res = await request(app)
      .post("/media")
      .set(bearer(tEditorA))
      .attach("file", grande, { filename: "grande.png", contentType: "image/png" });
    expect(res.status).toBe(400);
    expect(res.body.message).toContain("10 MB");
  });

  it("postId inválido responde 400 y no deja archivos", async () => {
    const antes = archivosEnDisco();
    const res = await request(app)
      .post("/media")
      .set(bearer(tEditorA))
      .field("postId", "abc")
      .attach("file", PNG, { filename: "a.png", contentType: "image/png" });
    expect(res.status).toBe(400);
    expect(archivosEnDisco()).toBe(antes);
  });

  it("postId inexistente responde 404 y no deja archivos", async () => {
    const antes = archivosEnDisco();
    const res = await request(app)
      .post("/media")
      .set(bearer(tEditorA))
      .field("postId", "99999999")
      .attach("file", PNG, { filename: "a.png", contentType: "image/png" });
    expect(res.status).toBe(404);
    expect(archivosEnDisco()).toBe(antes);
  });

  it("un editor no puede subir a un post de otro (403) y no deja archivos", async () => {
    const antes = archivosEnDisco();
    const res = await request(app)
      .post("/media")
      .set(bearer(tEditorB))
      .field("postId", String(postA.id))
      .attach("file", PNG, { filename: "a.png", contentType: "image/png" });
    expect(res.status).toBe(403);
    expect(archivosEnDisco()).toBe(antes);
  });

  it("el autor sube una imagen a su post y queda disponible en /uploads", async () => {
    const res = await request(app)
      .post("/media")
      .set(bearer(tEditorA))
      .field("postId", String(postA.id))
      .attach("file", PNG, { filename: "original.png", contentType: "image/png" });
    expect(res.status).toBe(201);

    subido = res.body.data;
    expect(subido.fileType).toBe("image");
    expect(subido.postId).toBe(postA.id);
    expect(subido.filePath.startsWith("/uploads/")).toBe(true);
    expect(subido.filePath).not.toContain("original");
    expect(fs.existsSync(path.join(UPLOADS_DIR, path.basename(subido.filePath)))).toBe(true);

    const publico = await request(app).get(subido.filePath);
    expect(publico.status).toBe(200);
    expect(publico.headers["content-type"]).toContain("image/png");
    expect(publico.headers["cross-origin-resource-policy"]).toBe("cross-origin");
  });

  it("se puede subir un archivo sin post", async () => {
    const res = await request(app)
      .post("/media")
      .set(bearer(tEditorA))
      .attach("file", Buffer.from("%PDF-1.4"), { filename: "doc.pdf", contentType: "application/pdf" });
    expect(res.status).toBe(201);
    expect(res.body.data.postId).toBeNull();
    expect(res.body.data.fileType).toBe("document");
    huerfano = res.body.data;
  });

  it("listar: todos, por postId, postId inválido y sin resultados", async () => {
    const todos = await request(app).get("/media").set(bearer(tEditorA));
    expect(todos.status).toBe(200);

    const porPost = await request(app).get(`/media?postId=${postA.id}`).set(bearer(tEditorA));
    expect(porPost.status).toBe(200);
    expect(JSON.stringify(porPost.body)).toContain(subido.filePath);

    const invalido = await request(app).get("/media?postId=abc").set(bearer(tEditorA));
    expect(invalido.status).toBe(400);

    const vacio = await request(app).get(`/media?postId=${postVacio.id}`).set(bearer(tEditorA));
    expect(vacio.status).toBe(404);
  });

  it("obtener por id: 200, 400 y 404", async () => {
    expect((await request(app).get(`/media/${subido.id}`).set(bearer(tEditorA))).status).toBe(200);
    expect((await request(app).get("/media/abc").set(bearer(tEditorA))).status).toBe(400);
    expect((await request(app).get("/media/99999999").set(bearer(tEditorA))).status).toBe(404);
  });

  it("otro editor no puede eliminar el archivo (403)", async () => {
    const res = await request(app).delete(`/media/${subido.id}`).set(bearer(tEditorB));
    expect(res.status).toBe(403);
  });

  it("el autor elimina su archivo y también desaparece del disco", async () => {
    const res = await request(app).delete(`/media/${subido.id}`).set(bearer(tEditorA));
    expect(res.status).toBe(200);
    expect(fs.existsSync(path.join(UPLOADS_DIR, path.basename(subido.filePath)))).toBe(false);

    const otraVez = await request(app).delete(`/media/${subido.id}`).set(bearer(tEditorA));
    expect(otraVez.status).toBe(404);
  });

  it("un archivo sin post solo lo elimina el admin", async () => {
    const editor = await request(app).delete(`/media/${huerfano.id}`).set(bearer(tEditorA));
    expect(editor.status).toBe(403);

    const admin = await request(app).delete(`/media/${huerfano.id}`).set(bearer(tAdmin));
    expect(admin.status).toBe(200);
  });
});