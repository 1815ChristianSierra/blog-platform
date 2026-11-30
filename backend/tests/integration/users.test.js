import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer } from "../helpers.js";

describe("usuarios", () => {
  let admin;
  let editor;
  let tAdmin;
  let tEditor;
  let tLector;

  beforeAll(async () => {
    await limpiarBD();
    admin = await crearUsuario("admin");
    editor = await crearUsuario("editor");
    const lector = await crearUsuario("user");

    tAdmin = await obtenerToken(app, admin.email);
    tEditor = await obtenerToken(app, editor.email);
    tLector = await obtenerToken(app, lector.email);
  });

  afterAll(async () => {
    await limpiarBD();
    await prisma.$disconnect();
  });

  it("GET /users: 401 sin token, 403 al editor, 200 al admin sin contraseñas", async () => {
    expect((await request(app).get("/users")).status).toBe(401);
    expect((await request(app).get("/users").set(bearer(tEditor))).status).toBe(403);

    const res = await request(app).get("/users").set(bearer(tAdmin));
    expect(res.status).toBe(200);
    expect(JSON.stringify(res.body)).toContain(admin.email);
    expect(JSON.stringify(res.body)).not.toContain("password");
  });

  it("GET /users/me funciona para cualquier rol", async () => {
    const res = await request(app).get("/users/me").set(bearer(tLector));
    expect(res.status).toBe(200);
  });

  it("GET /users/:id: 200, 400 con id inválido y 404 si no existe", async () => {
    expect((await request(app).get(`/users/${editor.id}`).set(bearer(tAdmin))).status).toBe(200);
    expect((await request(app).get("/users/abc").set(bearer(tAdmin))).status).toBe(400);
    expect((await request(app).get("/users/99999999").set(bearer(tAdmin))).status).toBe(404);
  });

  it("crear usuario: 403 al editor y 400 con cuerpo vacío", async () => {
    const datos = {
      name: "Nuevo Editor",
      email: "nuevo.editor@test.com",
      password: "Clave12345",
      role: "editor",
    };
    expect((await request(app).post("/users").set(bearer(tEditor)).send(datos)).status).toBe(403);
    expect((await request(app).post("/users").set(bearer(tAdmin)).send({})).status).toBe(400);
  });

  it("el admin crea un usuario con el rol indicado y un email repetido da 409", async () => {
    const datos = {
      name: "Nuevo Editor",
      email: "nuevo.editor@test.com",
      password: "Clave12345",
      role: "editor",
    };
    const res = await request(app).post("/users").set(bearer(tAdmin)).send(datos);
    expect(res.status).toBe(201);

    const guardado = await prisma.user.findUnique({ where: { email: datos.email } });
    expect(guardado.role).toBe("editor");

    const repetido = await request(app).post("/users").set(bearer(tAdmin)).send(datos);
    expect(repetido.status).toBe(409);
  });

  it("el admin no puede eliminarse a sí mismo (400)", async () => {
    const res = await request(app).delete(`/users/${admin.id}`).set(bearer(tAdmin));
    expect(res.status).toBe(400);
  });

  it("no se elimina un usuario que tiene posts (409)", async () => {
    await prisma.post.create({
      data: {
        userId: editor.id,
        title: "Post del editor",
        slug: "post-del-editor",
        content: "Contenido",
        summary: "Resumen",
        status: "draft",
      },
    });
    const res = await request(app).delete(`/users/${editor.id}`).set(bearer(tAdmin));
    expect(res.status).toBe(409);
  });

  it("se elimina un usuario sin posts", async () => {
    const sinPosts = await prisma.user.findUnique({
      where: { email: "nuevo.editor@test.com" },
    });
    const res = await request(app).delete(`/users/${sinPosts.id}`).set(bearer(tAdmin));
    expect(res.status).toBe(200);
    expect(await prisma.user.findUnique({ where: { id: sinPosts.id } })).toBeNull();
  });
});