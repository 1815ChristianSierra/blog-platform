import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer } from "../helpers.js";

afterAll(async () => {
  await limpiarBD();
  await prisma.$disconnect();
});

describe.each([
  { ruta: "/categories", modelo: "category" },
  { ruta: "/tags", modelo: "tag" },
])("CRUD $ruta", ({ ruta, modelo }) => {
  let tAdmin;
  let tEditor;
  let tLector;
  let registro;

  beforeAll(async () => {
    await limpiarBD();
    const admin = await crearUsuario("admin");
    const editor = await crearUsuario("editor");
    const lector = await crearUsuario("user");
    tAdmin = await obtenerToken(app, admin.email);
    tEditor = await obtenerToken(app, editor.email);
    tLector = await obtenerToken(app, lector.email);
  });

  it("la lista vacía responde 404", async () => {
    const res = await request(app).get(ruta);
    expect(res.status).toBe(404);
  });

  it("crear sin token responde 401", async () => {
    const res = await request(app).post(ruta).send({ name: "Sin token" });
    expect(res.status).toBe(401);
  });

  it("crear como lector responde 403", async () => {
    const res = await request(app).post(ruta).set(bearer(tLector)).send({ name: "Lector" });
    expect(res.status).toBe(403);
  });

  it("crear con cuerpo vacío responde 400", async () => {
    const res = await request(app).post(ruta).set(bearer(tEditor)).send({});
    expect(res.status).toBe(400);
  });

  it("el editor crea y el slug se deriva del nombre", async () => {
    const res = await request(app).post(ruta).set(bearer(tEditor)).send({ name: "Ñandú Azul" });
    expect(res.status).toBe(201);

    registro = await prisma[modelo].findFirst({ where: { name: "Ñandú Azul" } });
    expect(registro.slug).toBe("nandu-azul");
  });

  it("un duplicado responde 409", async () => {
    const res = await request(app).post(ruta).set(bearer(tEditor)).send({ name: "Ñandú Azul" });
    expect(res.status).toBe(409);
  });

  it("la lista pública incluye el registro creado", async () => {
    const res = await request(app).get(ruta);
    expect(res.status).toBe(200);
    expect(JSON.stringify(res.body)).toContain("nandu-azul");
  });

  it("obtener por id: 200, 400 con id inválido y 404 si no existe", async () => {
    const ok = await request(app).get(`${ruta}/${registro.id}`);
    expect(ok.status).toBe(200);

    const invalido = await request(app).get(`${ruta}/abc`);
    expect(invalido.status).toBe(400);

    const noExiste = await request(app).get(`${ruta}/99999999`);
    expect(noExiste.status).toBe(404);
  });

  it("el editor actualiza el nombre y el slug se conserva", async () => {
    const res = await request(app)
      .put(`${ruta}/${registro.id}`)
      .set(bearer(tEditor))
      .send({ name: "Otro Nombre" });
    expect(res.status).toBe(200);

    const actualizado = await prisma[modelo].findUnique({ where: { id: registro.id } });
    expect(actualizado.name).toBe("Otro Nombre");
    expect(actualizado.slug).toBe("nandu-azul");
  });

  it("el editor no puede eliminar (403)", async () => {
    const res = await request(app).delete(`${ruta}/${registro.id}`).set(bearer(tEditor));
    expect(res.status).toBe(403);
  });

  it("el admin elimina y luego ya no existe", async () => {
    const res = await request(app).delete(`${ruta}/${registro.id}`).set(bearer(tAdmin));
    expect(res.status).toBe(200);

    const despues = await request(app).get(`${ruta}/${registro.id}`);
    expect(despues.status).toBe(404);
  });
});