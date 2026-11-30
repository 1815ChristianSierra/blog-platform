import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer } from "../helpers.js";

describe("posts", () => {
  let editorA;
  let tAdmin;
  let tEditorA;
  let tEditorB;
  let tLector;
  let publicado;
  let borrador;

  beforeAll(async () => {
    await limpiarBD();
    const admin = await crearUsuario("admin");
    editorA = await crearUsuario("editor");
    const editorB = await crearUsuario("editor");
    const lector = await crearUsuario("user");

    tAdmin = await obtenerToken(app, admin.email);
    tEditorA = await obtenerToken(app, editorA.email);
    tEditorB = await obtenerToken(app, editorB.email);
    tLector = await obtenerToken(app, lector.email);

    publicado = await prisma.post.create({
      data: {
        userId: editorA.id,
        title: "Post Publicado",
        slug: "post-publicado",
        content: "Contenido publicado",
        summary: "Resumen",
        status: "published",
        publishedAt: new Date(),
      },
    });
    borrador = await prisma.post.create({
      data: {
        userId: editorA.id,
        title: "Post Borrador",
        slug: "post-borrador",
        content: "Contenido borrador",
        summary: "Resumen",
        status: "draft",
      },
    });
  });

  afterAll(async () => {
    await limpiarBD();
    await prisma.$disconnect();
  });

  it("la lista pública solo muestra posts publicados", async () => {
    const res = await request(app).get("/posts");
    expect(res.status).toBe(200);
    const texto = JSON.stringify(res.body);
    expect(texto).toContain("post-publicado");
    expect(texto).not.toContain("post-borrador");
  });

  it("la búsqueda y la paginación responden 200", async () => {
    const buscar = await request(app).get("/posts?search=publicado");
    expect(buscar.status).toBe(200);
    expect(JSON.stringify(buscar.body)).toContain("post-publicado");

    const paginado = await request(app).get("/posts?page=1&limit=5");
    expect(paginado.status).toBe(200);
  });

  it("por slug: el publicado responde 200; el borrador y uno inexistente, 404", async () => {
    const ok = await request(app).get("/posts/slug/post-publicado");
    expect(ok.status).toBe(200);

    const draft = await request(app).get("/posts/slug/post-borrador");
    expect(draft.status).toBe(404);

    const noExiste = await request(app).get("/posts/slug/no-existe");
    expect(noExiste.status).toBe(404);
  });

  it("/posts/manage: 401 sin token, 403 al lector, 200 al editor", async () => {
    expect((await request(app).get("/posts/manage")).status).toBe(401);
    expect((await request(app).get("/posts/manage").set(bearer(tLector))).status).toBe(403);
    expect((await request(app).get("/posts/manage").set(bearer(tEditorA))).status).toBe(200);
  });

  it("el admin ve un borrador por id", async () => {
    const res = await request(app).get(`/posts/${borrador.id}`).set(bearer(tAdmin));
    expect(res.status).toBe(200);
  });

  it("crear: el lector recibe 403 y un cuerpo vacío recibe 400", async () => {
    const lector = await request(app)
      .post("/posts")
      .set(bearer(tLector))
      .send({ title: "No puedo", content: "x" });
    expect(lector.status).toBe(403);

    const vacio = await request(app).post("/posts").set(bearer(tEditorA)).send({});
    expect(vacio.status).toBe(400);
  });

  it("el editor crea un post y queda como su autor", async () => {
    const res = await request(app).post("/posts").set(bearer(tEditorA)).send({
      title: "Nuevo Post",
      content: "Contenido del nuevo post",
      summary: "Resumen",
      status: "draft",
    });
    expect(res.status).toBe(201);

    const guardado = await prisma.post.findFirst({ where: { title: "Nuevo Post" } });
    expect(guardado.userId).toBe(editorA.id);
    expect(guardado.slug).toBe("nuevo-post");
  });

  it("eliminar: id inválido 400, inexistente 404", async () => {
    expect((await request(app).delete("/posts/abc").set(bearer(tAdmin))).status).toBe(400);
    expect((await request(app).delete("/posts/99999999").set(bearer(tAdmin))).status).toBe(404);
  });

  it("un editor no puede eliminar posts de otro editor (403)", async () => {
    const res = await request(app).delete(`/posts/${publicado.id}`).set(bearer(tEditorB));
    expect(res.status).toBe(403);
  });

  it("el autor elimina su propio post", async () => {
    const res = await request(app).delete(`/posts/${borrador.id}`).set(bearer(tEditorA));
    expect(res.status).toBe(200);
    expect(await prisma.post.findUnique({ where: { id: borrador.id } })).toBeNull();
  });

  it("el admin elimina cualquier post", async () => {
    const res = await request(app).delete(`/posts/${publicado.id}`).set(bearer(tAdmin));
    expect(res.status).toBe(200);
    expect(await prisma.post.findUnique({ where: { id: publicado.id } })).toBeNull();
  });
});