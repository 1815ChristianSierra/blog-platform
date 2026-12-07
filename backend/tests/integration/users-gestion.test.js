import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach, vi } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer, PASSWORD } from "../helpers.js";

describe("usuarios: validaciones, actualización y errores", () => {
  let admin;
  let tAdmin;
  let tEditor;

  const login = (email, password) =>
    request(app).post("/auth/login").send({ email, password });

  // Datos mínimos válidos para actualizar a un usuario
  const datosDe = (usuario, extra = {}) => ({
    name: usuario.name,
    email: usuario.email,
    role: usuario.role,
    ...extra,
  });

  const actualizar = (id, cuerpo, token = tAdmin) =>
    request(app).put(`/users/${id}`).set(bearer(token)).send(cuerpo);

  beforeAll(async () => {
    await limpiarBD();
    admin = await crearUsuario("admin");
    const editor = await crearUsuario("editor");
    tAdmin = await obtenerToken(app, admin.email);
    tEditor = await obtenerToken(app, editor.email);
  });

  afterAll(async () => {
    await limpiarBD();
    await prisma.$disconnect();
  });

  describe("crear", () => {
    const valido = {
      name: "Persona Válida",
      email: "persona.valida@test.com",
      password: "Clave12345",
      role: "user",
    };

    it("rechaza contraseña corta, rol inválido y email inválido", async () => {
      const corta = await request(app)
        .post("/users")
        .set(bearer(tAdmin))
        .send({ ...valido, password: "corta" });
      expect(corta.status).toBe(400);

      const rol = await request(app)
        .post("/users")
        .set(bearer(tAdmin))
        .send({ ...valido, role: "superadmin" });
      expect(rol.status).toBe(400);

      const email = await request(app)
        .post("/users")
        .set(bearer(tAdmin))
        .send({ ...valido, email: "no-es-email" });
      expect(email.status).toBe(400);
    });

    it("guarda los datos opcionales y la contraseña cifrada", async () => {
      const res = await request(app)
        .post("/users")
        .set(bearer(tAdmin))
        .send({
          ...valido,
          descripcion: "Una descripción",
          urlfacebook: "https://facebook.com/persona",
        });
      expect(res.status).toBe(201);

      const guardado = await prisma.user.findUnique({ where: { email: valido.email } });
      expect(guardado.descripcion).toBe("Una descripción");
      expect(guardado.urlfacebook).toBe("https://facebook.com/persona");
      expect(guardado.password).not.toBe(valido.password);
    });
  });

  describe("actualizar", () => {
    it("solo el admin puede (403 al editor)", async () => {
      const objetivo = await crearUsuario("user");
      const res = await actualizar(objetivo.id, datosDe(objetivo), tEditor);
      expect(res.status).toBe(403);
    });

    it("valida el id, el cuerpo y la existencia del usuario", async () => {
      expect((await actualizar("abc", {})).status).toBe(400);
      expect((await actualizar(admin.id, {})).status).toBe(400);

      const inexistente = await crearUsuario("user");
      expect((await actualizar(99999999, datosDe(inexistente))).status).toBe(404);
    });

    it("el admin no puede cambiar su propio rol, pero sí sus otros datos", async () => {
      const rol = await actualizar(admin.id, datosDe(admin, { role: "editor" }));
      expect(rol.status).toBe(400);

      const nombre = await actualizar(admin.id, datosDe(admin, { name: "Admin Renombrado" }));
      expect(nombre.status).toBe(200);
    });

    it("sin contraseña nueva se conserva la anterior", async () => {
      const objetivo = await crearUsuario("user");

      const res = await actualizar(objetivo.id, datosDe(objetivo, { name: "Mismo acceso" }));
      expect(res.status).toBe(200);

      const acceso = await login(objetivo.email, PASSWORD);
      expect(acceso.status).toBe(200);
    });

    it("con contraseña nueva, la anterior deja de servir", async () => {
      const objetivo = await crearUsuario("user");

      const res = await actualizar(objetivo.id, datosDe(objetivo, { password: "ClaveNueva999" }));
      expect(res.status).toBe(200);

      expect((await login(objetivo.email, PASSWORD)).status).toBe(401);
      expect((await login(objetivo.email, "ClaveNueva999")).status).toBe(200);
    });

    it("rechaza una contraseña nueva demasiado corta", async () => {
      const objetivo = await crearUsuario("user");
      const res = await actualizar(objetivo.id, datosDe(objetivo, { password: "corta" }));
      expect(res.status).toBe(400);
    });

    it("el cambio de rol queda guardado", async () => {
      const objetivo = await crearUsuario("user");

      const res = await actualizar(objetivo.id, datosDe(objetivo, { role: "editor" }));
      expect(res.status).toBe(200);

      const guardado = await prisma.user.findUnique({ where: { id: objetivo.id } });
      expect(guardado.role).toBe("editor");
    });

    it("un email de otro usuario da 409", async () => {
      const uno = await crearUsuario("user");
      const dos = await crearUsuario("user");

      const res = await actualizar(dos.id, datosDe(dos, { email: uno.email }));
      expect(res.status).toBe(409);
    });

    it("los datos opcionales se conservan si no se envían y se borran si van vacíos", async () => {
      const objetivo = await crearUsuario("user");

      await actualizar(
        objetivo.id,
        datosDe(objetivo, {
          descripcion: "Bio",
          urlfacebook: "https://facebook.com/a",
          urlinstagram: "https://instagram.com/a",
          urlyoutube: "https://youtube.com/a",
        })
      );

      await actualizar(objetivo.id, datosDe(objetivo));
      const conservado = await prisma.user.findUnique({ where: { id: objetivo.id } });
      expect(conservado.descripcion).toBe("Bio");
      expect(conservado.urlfacebook).toBe("https://facebook.com/a");
      expect(conservado.urlinstagram).toBe("https://instagram.com/a");
      expect(conservado.urlyoutube).toBe("https://youtube.com/a");

      await actualizar(
        objetivo.id,
        datosDe(objetivo, { descripcion: "", urlfacebook: "", urlinstagram: "", urlyoutube: "" })
      );
      const vacio = await prisma.user.findUnique({ where: { id: objetivo.id } });
      expect(vacio.descripcion).toBeNull();
      expect(vacio.urlfacebook).toBeNull();
      expect(vacio.urlinstagram).toBeNull();
      expect(vacio.urlyoutube).toBeNull();
    });

    it("rechaza una URL de red social inválida", async () => {
      const objetivo = await crearUsuario("user");
      const res = await actualizar(objetivo.id, datosDe(objetivo, { urlfacebook: "no-es-url" }));
      expect(res.status).toBe(400);
    });
  });

  describe("eliminar", () => {
    it("valida el id, la existencia y el permiso", async () => {
      expect((await request(app).delete("/users/abc").set(bearer(tAdmin))).status).toBe(400);
      expect((await request(app).delete("/users/99999999").set(bearer(tAdmin))).status).toBe(404);

      const objetivo = await crearUsuario("user");
      expect((await request(app).delete(`/users/${objetivo.id}`).set(bearer(tEditor))).status).toBe(
        403
      );
    });
  });

  describe("perfil propio", () => {
    it("si el usuario ya no existe responde 404", async () => {
      const fantasma = await crearUsuario("user");
      const token = await obtenerToken(app, fantasma.email);
      await prisma.user.delete({ where: { id: fantasma.id } });

      const res = await request(app).get("/users/me").set(bearer(token));
      expect(res.status).toBe(404);
    });
  });

  describe("errores internos del servidor (500)", () => {
    const fallo = new Error("fallo simulado de la base de datos");
    const cuerpo = {
      name: "Falla",
      email: "falla@test.com",
      password: "Clave12345",
      role: "user",
    };

    beforeEach(() => {
      vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    it("listar responde 500", async () => {
      vi.spyOn(prisma.user, "findMany").mockRejectedValueOnce(fallo);
      expect((await request(app).get("/users").set(bearer(tAdmin))).status).toBe(500);
    });

    it("el perfil propio responde 500", async () => {
      vi.spyOn(prisma.user, "findUnique").mockRejectedValueOnce(fallo);
      expect((await request(app).get("/users/me").set(bearer(tAdmin))).status).toBe(500);
    });

    it("consultar por id responde 500", async () => {
      vi.spyOn(prisma.user, "findUnique").mockRejectedValueOnce(fallo);
      expect((await request(app).get("/users/1").set(bearer(tAdmin))).status).toBe(500);
    });

    it("crear responde 500", async () => {
      vi.spyOn(prisma.user, "create").mockRejectedValueOnce(fallo);
      const res = await request(app).post("/users").set(bearer(tAdmin)).send(cuerpo);
      expect(res.status).toBe(500);
    });

    it("actualizar responde 500", async () => {
      vi.spyOn(prisma.user, "findUnique").mockRejectedValueOnce(fallo);
      const res = await request(app)
        .put("/users/1")
        .set(bearer(tAdmin))
        .send({ name: "X", email: "x@test.com", role: "user" });
      expect(res.status).toBe(500);
    });

    it("eliminar responde 500", async () => {
      vi.spyOn(prisma.user, "findUnique").mockRejectedValueOnce(fallo);
      expect((await request(app).delete("/users/99").set(bearer(tAdmin))).status).toBe(500);
    });
  });
});