import { describe, it, expect, beforeAll, afterAll, beforeEach, afterEach, vi } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer } from "../helpers.js";

describe("posts: filtros, relaciones, gestión y actualización", () => {
  let admin;
  let editorA;
  let editorB;
  let tAdmin;
  let tEditorA;
  let tEditorB;
  let tLector;
  let nodeCat;
  let webCat;
  let apiTag;
  let dbTag;

  const cuerpoBase = { title: "Un post", content: "Contenido del post" };

  // Crea un post por la API como el editor A y devuelve su id
  async function crearPost(extra = {}) {
    const res = await request(app)
      .post("/posts")
      .set(bearer(tEditorA))
      .send({ ...cuerpoBase, ...extra });
    expect(res.status).toBe(201);
    return res.body.data;
  }

  const relacionesDe = async (id) => {
    const post = await prisma.post.findUnique({
      where: { id },
      include: { categories: true, tags: true },
    });
    return {
      categorias: post.categories.map((c) => c.categoryId).sort(),
      etiquetas: post.tags.map((t) => t.tagId).sort(),
    };
  };

  beforeAll(async () => {
    await limpiarBD();
    admin = await crearUsuario("admin");
    editorA = await crearUsuario("editor");
    editorB = await crearUsuario("editor");
    const lector = await crearUsuario("user");

    tAdmin = await obtenerToken(app, admin.email);
    tEditorA = await obtenerToken(app, editorA.email);
    tEditorB = await obtenerToken(app, editorB.email);
    tLector = await obtenerToken(app, lector.email);

    nodeCat = await prisma.category.create({ data: { name: "Node", slug: "node" } });
    webCat = await prisma.category.create({ data: { name: "Web", slug: "web" } });
    apiTag = await prisma.tag.create({ data: { name: "API", slug: "api" } });
    dbTag = await prisma.tag.create({ data: { name: "BD", slug: "bd" } });
  });

  afterAll(async () => {
    await limpiarBD();
    await prisma.$disconnect();
  });

  describe("listado público", () => {
    it("filtra por categoría y por etiqueta", async () => {
      await crearPost({
        title: "Con relaciones",
        status: "published",
        categoryIds: [nodeCat.id],
        tagIds: [apiTag.id],
      });

      const porCategoria = await request(app).get("/posts?category=node");
      expect(porCategoria.status).toBe(200);
      expect(JSON.stringify(porCategoria.body)).toContain("con-relaciones");

      const porEtiqueta = await request(app).get("/posts?tag=api");
      expect(JSON.stringify(porEtiqueta.body)).toContain("con-relaciones");

      const otraCategoria = await request(app).get("/posts?category=web");
      expect(otraCategoria.status).toBe(200);
      expect(otraCategoria.body.data.items).toHaveLength(0);
    });

    it("rechaza parámetros inválidos con 400", async () => {
      expect((await request(app).get("/posts?limit=100")).status).toBe(400);
      expect((await request(app).get("/posts?page=0")).status).toBe(400);
    });
  });

  describe("crear", () => {
    it("guarda las categorías y etiquetas indicadas", async () => {
      const { id } = await crearPost({
        title: "Crear con relaciones",
        categoryIds: [nodeCat.id, webCat.id],
        tagIds: [apiTag.id],
      });

      expect(await relacionesDe(id)).toEqual({
        categorias: [nodeCat.id, webCat.id].sort(),
        etiquetas: [apiTag.id],
      });
    });

    it("al publicar sin fecha usa la fecha actual", async () => {
      const { id } = await crearPost({ title: "Publicado ahora", status: "published" });
      const guardado = await prisma.post.findUnique({ where: { id } });
      expect(guardado.publishedAt).not.toBeNull();
    });

    it("respeta un slug indicado y rechaza uno con formato inválido", async () => {
      const ok = await crearPost({ title: "Slug propio", slug: "mi-slug-propio" });
      expect(ok.slug).toBe("mi-slug-propio");

      const mal = await request(app)
        .post("/posts")
        .set(bearer(tEditorA))
        .send({ ...cuerpoBase, slug: "Slug Con Mayúsculas" });
      expect(mal.status).toBe(400);
    });

    it("una categoría o etiqueta inexistente da 404", async () => {
      const categoria = await request(app)
        .post("/posts")
        .set(bearer(tEditorA))
        .send({ ...cuerpoBase, title: "Cat inexistente", categoryIds: [99999999] });
      expect(categoria.status).toBe(404);

      const etiqueta = await request(app)
        .post("/posts")
        .set(bearer(tEditorA))
        .send({ ...cuerpoBase, title: "Tag inexistente", tagIds: [99999999] });
      expect(etiqueta.status).toBe(404);
    });

    it("un slug repetido da 409", async () => {
      await crearPost({ title: "Slug repetido" });
      const repetido = await request(app)
        .post("/posts")
        .set(bearer(tEditorA))
        .send({ ...cuerpoBase, title: "Slug repetido" });
      expect(repetido.status).toBe(409);
    });

    it("un título sin letras ni números no puede generar slug (400)", async () => {
      const res = await request(app)
        .post("/posts")
        .set(bearer(tEditorA))
        .send({ ...cuerpoBase, title: "***" });
      expect(res.status).toBe(400);
    });

    it("ids repetidos en categoryIds dan 400", async () => {
      const res = await request(app)
        .post("/posts")
        .set(bearer(tEditorA))
        .send({ ...cuerpoBase, title: "Ids repetidos", categoryIds: [nodeCat.id, nodeCat.id] });
      expect(res.status).toBe(400);
    });
  });

  describe("listado de gestión y consulta por id", () => {
    let deA;
    let deB;

    beforeAll(async () => {
      deA = await crearPost({ title: "Gestion de A", status: "draft" });
      const res = await request(app)
        .post("/posts")
        .set(bearer(tEditorB))
        .send({ ...cuerpoBase, title: "Gestion de B", status: "archived" });
      deB = res.body.data;
    });

    it("el editor solo ve sus posts y el admin ve todos", async () => {
      const comoEditor = await request(app).get("/posts/manage?limit=50").set(bearer(tEditorA));
      const textoEditor = JSON.stringify(comoEditor.body);
      expect(textoEditor).toContain("gestion-de-a");
      expect(textoEditor).not.toContain("gestion-de-b");

      const comoAdmin = await request(app).get("/posts/manage?limit=50").set(bearer(tAdmin));
      const textoAdmin = JSON.stringify(comoAdmin.body);
      expect(textoAdmin).toContain("gestion-de-a");
      expect(textoAdmin).toContain("gestion-de-b");
    });

    it("filtra por estado y rechaza uno inválido", async () => {
      const archivados = await request(app)
        .get("/posts/manage?status=archived&limit=50")
        .set(bearer(tAdmin));
      expect(archivados.status).toBe(200);
      expect(JSON.stringify(archivados.body)).toContain("gestion-de-b");
      expect(JSON.stringify(archivados.body)).not.toContain("gestion-de-a");

      const invalido = await request(app).get("/posts/manage?status=otro").set(bearer(tAdmin));
      expect(invalido.status).toBe(400);
    });

    it("por id: 400, 404, 403 a un editor ajeno y 200 al autor", async () => {
      expect((await request(app).get("/posts/abc").set(bearer(tAdmin))).status).toBe(400);
      expect((await request(app).get("/posts/99999999").set(bearer(tAdmin))).status).toBe(404);
      expect((await request(app).get(`/posts/${deA.id}`).set(bearer(tEditorB))).status).toBe(403);

      const propio = await request(app).get(`/posts/${deA.id}`).set(bearer(tEditorA));
      expect(propio.status).toBe(200);
      expect(propio.body.data.author.id).toBe(editorA.id);
    });

    it("el editor B puede consultar por id su propio post", async () => {
      const res = await request(app).get(`/posts/${deB.id}`).set(bearer(tEditorB));
      expect(res.status).toBe(200);
    });
  });

  describe("actualizar", () => {
    let post;

    beforeEach(async () => {
      post = await crearPost({
        title: `Para actualizar ${Date.now()}-${Math.random()}`,
        summary: "Resumen original",
        featuredImage: "/uploads/original.png",
        categoryIds: [nodeCat.id],
        tagIds: [apiTag.id],
      });
    });

    const actualizar = (id, token, cuerpo) =>
      request(app).put(`/posts/${id}`).set(bearer(token)).send(cuerpo);

    it("valida el id, el cuerpo y la existencia del post", async () => {
      expect((await actualizar("abc", tEditorA, cuerpoBase)).status).toBe(400);
      expect((await actualizar(post.id, tEditorA, {})).status).toBe(400);
      expect((await actualizar(99999999, tEditorA, cuerpoBase)).status).toBe(404);
    });

    it("un lector recibe 403; un editor ajeno también", async () => {
      expect((await actualizar(post.id, tLector, cuerpoBase)).status).toBe(403);

      const ajeno = await actualizar(post.id, tEditorB, cuerpoBase);
      expect(ajeno.status).toBe(403);
    });

    it("el autor cambia título y contenido; el slug se conserva", async () => {
      const res = await actualizar(post.id, tEditorA, {
        title: "Título nuevo",
        content: "Contenido nuevo",
      });
      expect(res.status).toBe(200);

      const guardado = await prisma.post.findUnique({ where: { id: post.id } });
      expect(guardado.title).toBe("Título nuevo");
      expect(guardado.content).toBe("Contenido nuevo");
      expect(guardado.slug).toBe(post.slug);
    });

    it("si no se envían categorías ni etiquetas se conservan", async () => {
      await actualizar(post.id, tEditorA, cuerpoBase);

      expect(await relacionesDe(post.id)).toEqual({
        categorias: [nodeCat.id],
        etiquetas: [apiTag.id],
      });
    });

    it("si se envían, reemplazan a las actuales; con [] se quitan todas", async () => {
      await actualizar(post.id, tEditorA, {
        ...cuerpoBase,
        categoryIds: [webCat.id],
        tagIds: [dbTag.id],
      });
      expect(await relacionesDe(post.id)).toEqual({
        categorias: [webCat.id],
        etiquetas: [dbTag.id],
      });

      await actualizar(post.id, tEditorA, { ...cuerpoBase, categoryIds: [], tagIds: [] });
      expect(await relacionesDe(post.id)).toEqual({ categorias: [], etiquetas: [] });
    });

    it("una categoría o etiqueta inexistente da 404", async () => {
      const categoria = await actualizar(post.id, tEditorA, {
        ...cuerpoBase,
        categoryIds: [99999999],
      });
      expect(categoria.status).toBe(404);

      const etiqueta = await actualizar(post.id, tEditorA, { ...cuerpoBase, tagIds: [99999999] });
      expect(etiqueta.status).toBe(404);
    });

    it("al publicar un borrador sin fecha se le pone la fecha actual", async () => {
      const antes = await prisma.post.findUnique({ where: { id: post.id } });
      expect(antes.publishedAt).toBeNull();

      await actualizar(post.id, tEditorA, { ...cuerpoBase, status: "published" });

      const despues = await prisma.post.findUnique({ where: { id: post.id } });
      expect(despues.status).toBe("published");
      expect(despues.publishedAt).not.toBeNull();
    });

    it("conserva resumen e imagen si no se envían, y los borra si van vacíos", async () => {
      await actualizar(post.id, tEditorA, cuerpoBase);
      const conservado = await prisma.post.findUnique({ where: { id: post.id } });
      expect(conservado.summary).toBe("Resumen original");
      expect(conservado.featuredImage).toBe("/uploads/original.png");

      await actualizar(post.id, tEditorA, { ...cuerpoBase, summary: "", featuredImage: "" });
      const vacio = await prisma.post.findUnique({ where: { id: post.id } });
      expect(vacio.summary).toBeNull();
      expect(vacio.featuredImage).toBeNull();
    });

    it("un slug de otro post da 409", async () => {
      const otro = await crearPost({ title: "Otro post con slug propio" });

      const res = await actualizar(post.id, tEditorA, { ...cuerpoBase, slug: otro.slug });
      expect(res.status).toBe(409);
    });

    it("el admin puede modificar el post de un editor", async () => {
      const res = await actualizar(post.id, tAdmin, { ...cuerpoBase, title: "Editado por admin" });
      expect(res.status).toBe(200);
    });
  });

  describe("eliminar", () => {
    it("al borrar un post se quitan sus vínculos con categorías y etiquetas", async () => {
      const { id } = await crearPost({
        title: "Se va con sus vínculos",
        categoryIds: [nodeCat.id],
        tagIds: [apiTag.id],
      });

      const res = await request(app).delete(`/posts/${id}`).set(bearer(tEditorA));
      expect(res.status).toBe(200);

      expect(await prisma.postCategory.count({ where: { postId: id } })).toBe(0);
      expect(await prisma.postTag.count({ where: { postId: id } })).toBe(0);
    });
  });

  describe("errores internos del servidor (500)", () => {
    beforeEach(() => {
      vi.spyOn(console, "error").mockImplementation(() => {});
    });

    afterEach(() => {
      vi.restoreAllMocks();
    });

    const fallo = new Error("fallo simulado de la base de datos");

    it("el listado público responde 500", async () => {
      vi.spyOn(prisma.post, "count").mockRejectedValueOnce(fallo);
      expect((await request(app).get("/posts")).status).toBe(500);
    });

    it("el post por slug responde 500", async () => {
      vi.spyOn(prisma.post, "findFirst").mockRejectedValueOnce(fallo);
      expect((await request(app).get("/posts/slug/cualquiera")).status).toBe(500);
    });

    it("el listado de gestión responde 500", async () => {
      vi.spyOn(prisma.post, "count").mockRejectedValueOnce(fallo);
      expect((await request(app).get("/posts/manage").set(bearer(tAdmin))).status).toBe(500);
    });

    it("consultar por id responde 500", async () => {
      vi.spyOn(prisma.post, "findUnique").mockRejectedValueOnce(fallo);
      expect((await request(app).get("/posts/1").set(bearer(tAdmin))).status).toBe(500);
    });

    it("crear responde 500", async () => {
      vi.spyOn(prisma.post, "create").mockRejectedValueOnce(fallo);
      const res = await request(app)
        .post("/posts")
        .set(bearer(tEditorA))
        .send({ ...cuerpoBase, title: "Fallo al crear" });
      expect(res.status).toBe(500);
    });

    it("actualizar responde 500", async () => {
      vi.spyOn(prisma.post, "findUnique").mockRejectedValueOnce(fallo);
      const res = await request(app).put("/posts/1").set(bearer(tAdmin)).send(cuerpoBase);
      expect(res.status).toBe(500);
    });

    it("eliminar responde 500", async () => {
      vi.spyOn(prisma.post, "findUnique").mockRejectedValueOnce(fallo);
      expect((await request(app).delete("/posts/1").set(bearer(tAdmin))).status).toBe(500);
    });
  });
});