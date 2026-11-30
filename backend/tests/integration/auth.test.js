import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer, PASSWORD } from "../helpers.js";

describe("autenticación", () => {
  let editor;
  let token;

  beforeAll(async () => {
    await limpiarBD();
    editor = await crearUsuario("editor");
  });

  afterAll(async () => {
    await limpiarBD();
    await prisma.$disconnect();
  });

  it("login con email inexistente responde 401", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "nadie@test.com", password: PASSWORD });
    expect(res.status).toBe(401);
    expect(res.body.message).toBe("Credenciales incorrectas.");
  });

  it("login con contraseña errónea responde 401", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: editor.email, password: "incorrecta123" });
    expect(res.status).toBe(401);
  });

  it("login correcto devuelve token, nombre y rol", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: editor.email, password: PASSWORD });
    expect(res.status).toBe(200);
    expect(res.body.data.rol).toBe("editor");
    expect(typeof res.body.data.token).toBe("string");
    token = res.body.data.token;
  });

  it("un segundo login con la sesión abierta responde 409", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: editor.email, password: PASSWORD });
    expect(res.status).toBe(409);
  });

  it("GET /users/me devuelve el usuario sin la contraseña", async () => {
    const res = await request(app).get("/users/me").set(bearer(token));
    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe(editor.email);
    expect(res.body.data.password).toBeUndefined();
  });

  it("un token inválido responde 401", async () => {
    const res = await request(app).get("/users/me").set(bearer("token-falso"));
    expect(res.status).toBe(401);
  });

  it("logout cierra la sesión y el token deja de servir", async () => {
    const salir = await request(app).post("/auth/logout").set(bearer(token));
    expect(salir.status).toBe(200);

    const res = await request(app).get("/users/me").set(bearer(token));
    expect(res.status).toBe(401);
  });

  it("después del logout se puede iniciar sesión de nuevo", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: editor.email, password: PASSWORD });
    expect(res.status).toBe(200);
  });
});

describe("registro público", () => {
  afterAll(async () => {
    await limpiarBD();
    await prisma.$disconnect();
  });

  const datos = {
    name: "Lector Prueba",
    email: "lector.registro@test.com",
    password: "Clave12345",
  };

  it("registra un usuario con rol user", async () => {
    const res = await request(app).post("/auth/register").send(datos);
    expect(res.status).toBe(201);

    const guardado = await prisma.user.findUnique({ where: { email: datos.email } });
    expect(guardado.role).toBe("user");
    expect(guardado.password).not.toBe(datos.password);
  });

  it("un email repetido responde 409", async () => {
    const res = await request(app).post("/auth/register").send(datos);
    expect(res.status).toBe(409);
  });

  it("el usuario registrado puede entrar pero no gestionar usuarios", async () => {
    const token = await obtenerToken(app, datos.email);
    const me = await request(app).get("/users/me").set(bearer(token));
    expect(me.status).toBe(200);

    const lista = await request(app).get("/users").set(bearer(token));
    expect(lista.status).toBe(403);
  });
});