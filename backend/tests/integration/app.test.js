import { describe, it, expect } from "vitest";
import request from "supertest";

process.env.JWT_SECRET ??= "secreto-de-pruebas";

const { default: app } = await import("../../src/app.js");

describe("GET /api/health", () => {
  it("responde 200", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
  });
});

describe("POST /auth/login", () => {
  it("rechaza un cuerpo vacío con 400", async () => {
    const res = await request(app).post("/auth/login").send({});
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors).toContain("El email es obligatorio.");
  });

  it("rechaza un email con formato inválido", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "no-es-email", password: "x" });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain("El email no tiene un formato válido.");
  });
});

describe("POST /auth/register", () => {
  it("rechaza el campo role", async () => {
    const res = await request(app).post("/auth/register").send({
      name: "Intruso",
      email: "intruso@example.com",
      password: "Clave12345",
      role: "admin",
    });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.errors.some((e) => e.includes("role") && e.includes("no está permitido"))).toBe(true);
  });

  it("rechaza una contraseña corta", async () => {
    const res = await request(app).post("/auth/register").send({
      name: "Corto",
      email: "corto@example.com",
      password: "123",
    });
    expect(res.status).toBe(400);
    expect(res.body.errors).toContain("La contraseña debe tener al menos 8 caracteres.");
  });
});

describe("rutas protegidas sin token", () => {
  it.each([
    ["get", "/users"],
    ["get", "/users/me"],
    ["post", "/posts"],
    ["get", "/media"],
    ["post", "/media"],
    ["post", "/auth/logout"],
  ])("%s %s responde 401", async (metodo, ruta) => {
    const res = await request(app)[metodo](ruta);
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});