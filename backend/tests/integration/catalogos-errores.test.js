import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach, vi } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer } from "../helpers.js";

afterAll(async () => {
  await limpiarBD();
  await prisma.$disconnect();
});

// Categorías y etiquetas comparten el mismo comportamiento
describe.each([
  { ruta: "/categories", modelo: "category", relacion: "categories", campoId: "categoryId" },
  { ruta: "/tags", modelo: "tag", relacion: "tags", campoId: "tagId" },
])("errores y casos límite de $ruta", ({ ruta, modelo, relacion, campoId }) => {
  let tAdmin;
  let tEditor;
  let autor;

  const crear = (name, slug) => prisma[modelo].create({ data: { name, slug } });

  beforeAll(async () => {
    await limpiarBD();
    const admin = await crearUsuario("admin");
    autor = await crearUsuario("editor");
    tAdmin = await obtenerToken(app, admin.email);
    tEditor = await obtenerToken(app, autor.email);
  });

  describe("crear", () => {
    it("usa el slug indicado y rechaza uno con formato inválido", async () => {
      const ok = await request(app)
        .post(ruta)
        .set(bearer(tEditor))
        .send({ name: "Con slug propio", slug: "slug-propio" });
      expect(ok.status).toBe(201);
      expect((await prisma[modelo].findUnique({ where: { id: ok.body.data.id } })).slug).toBe(
        "slug-propio"
      );

      const mal = await request(app)
        .post(ruta)
        .set(bearer(tEditor))
        .send({ name: "Slug malo", slug: "Slug Malo" });
      expect(mal.status).toBe(400);
    });

    it("un nombre sin letras ni números no puede generar slug (400)", async () => {
      const res = await request(app).post(ruta).set(bearer(tEditor)).send({ name: "***" });
      expect(res.status).toBe(400);
    });
  });

  describe("actualizar", () => {
    it("valida el id, el cuerpo y la existencia", async () => {
      const existente = await crear("Para validar", "para-validar");

      expect((await request(app).put(`${ruta}/abc`).set(bearer(tEditor)).send({ name: "X" })).status).toBe(400);
      expect((await request(app).put(`${ruta}/${existente.id}`).set(bearer(tEditor)).send({})).status).toBe(400);
      expect((await request(app).put(`${ruta}/99999999`).set(bearer(tEditor)).send({ name: "X" })).status).toBe(404);
    });

    it("cambia el slug cuando se envía uno nuevo", async () => {
      const existente = await crear("Slug cambiante", "slug-cambiante");

      const res = await request(app)
        .put(`${ruta}/${existente.id}`)
        .set(bearer(tEditor))
        .send({ name: "Slug cambiante", slug: "slug-cambiado" });
      expect(res.status).toBe(200);

      expect((await prisma[modelo].findUnique({ where: { id: existente.id } })).slug).toBe(
        "slug-cambiado"
      );
    });

    it("un slug de otro registro da 409", async () => {
      const uno = await crear("Primero", "primero");
      const dos = await crear("Segundo", "segundo");

      const res = await request(app)
        .put(`${ruta}/${dos.id}`)
        .set(bearer(tEditor))
        .send({ name: "Segundo", slug: uno.slug });
      expect(res.status).toBe(409);
    });
  });

  describe("eliminar", () => {
    it("valida el id y la existencia", async () => {
      expect((await request(app).delete(`${ruta}/abc`).set(bearer(tAdmin))).status).toBe(400);
      expect((await request(app).delete(`${ruta}/99999999`).set(bearer(tAdmin))).status).toBe(404);
    });

    it("los posts que lo usaban no se borran", async () => {
      const registro = await crear("Con posts", "con-posts");
      const post = await prisma.post.create({
        data: {
          userId: autor.id,
          title: "Post con vínculo",
          slug: `post-con-vinculo-${modelo}`,
          content: "Contenido",
          [relacion]: { create: [{ [campoId]: registro.id }] },
        },
      });

      const res = await request(app).delete(`${ruta}/${registro.id}`).set(bearer(tAdmin));
      expect(res.status).toBe(200);

      expect(await prisma.post.findUnique({ where: { id: post.id } })).not.toBeNull();
    });
  });

  describe("errores internos del servidor (500)", () => {
    const fallo = new Error("fallo simulado de la base de datos");

    beforeEach(() => {
      vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("listar responde 500", async () => {
      vi.spyOn(prisma[modelo], "findMany").mockRejectedValueOnce(fallo);
      expect((await request(app).get(ruta)).status).toBe(500);
    });

    it("consultar por id responde 500", async () => {
      vi.spyOn(prisma[modelo], "findUnique").mockRejectedValueOnce(fallo);
      expect((await request(app).get(`${ruta}/1`)).status).toBe(500);
    });

    it("crear responde 500", async () => {
      vi.spyOn(prisma[modelo], "create").mockRejectedValueOnce(fallo);
      const res = await request(app).post(ruta).set(bearer(tEditor)).send({ name: "Fallará" });
      expect(res.status).toBe(500);
    });

    it("actualizar responde 500", async () => {
      vi.spyOn(prisma[modelo], "findUnique").mockRejectedValueOnce(fallo);
      const res = await request(app).put(`${ruta}/1`).set(bearer(tEditor)).send({ name: "X" });
      expect(res.status).toBe(500);
    });

    it("eliminar responde 500", async () => {
      vi.spyOn(prisma[modelo], "findUnique").mockRejectedValueOnce(fallo);
      expect((await request(app).delete(`${ruta}/1`).set(bearer(tAdmin))).status).toBe(500);
    });
  });
});