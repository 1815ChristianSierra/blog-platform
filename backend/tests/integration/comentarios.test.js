import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import prisma from "../../src/config/prisma.js";
import app from "../../src/app.js";
import { limpiarBD, crearUsuario, obtenerToken, bearer } from "../helpers.js";

let admin;
let editor;
let otroEditor;
let lector;
let otroLector;
let tAdmin;
let tEditor;
let tOtroEditor;
let tLector;
let tOtroLector;
let publicado;
let borrador;

async function crearPost(userId, slug, status) {
  return prisma.post.create({
    data: { userId, title: `Post ${slug}`, slug, content: "Contenido", status },
  });
}

async function comentar(token, postId, content) {
  return request(app).post(`/posts/${postId}/comments`).set(bearer(token)).send({ content });
}

beforeAll(async () => {
  await limpiarBD();
  admin = await crearUsuario("admin");
  editor = await crearUsuario("editor");
  otroEditor = await crearUsuario("editor");
  lector = await crearUsuario("user");
  otroLector = await crearUsuario("user");
  tAdmin = await obtenerToken(app, admin.email);
  tEditor = await obtenerToken(app, editor.email);
  tOtroEditor = await obtenerToken(app, otroEditor.email);
  tLector = await obtenerToken(app, lector.email);
  tOtroLector = await obtenerToken(app, otroLector.email);

  // El artículo publicado es del editor; el borrador, también
  publicado = await crearPost(editor.id, "articulo-publicado", "published");
  borrador = await crearPost(editor.id, "articulo-borrador", "draft");
});

afterAll(async () => {
  await limpiarBD();
  await prisma.$disconnect();
});

describe("GET /posts/:postId/comments", () => {
  it("un artículo sin comentarios responde 200 con la lista vacía", async () => {
    const res = await request(app).get(`/posts/${publicado.id}/comments`);

    expect(res.status).toBe(200);
    expect(res.body.data.items).toEqual([]);
    expect(res.body.data.pagination).toEqual({ page: 1, limit: 20, total: 0, totalPages: 0 });
  });

  it("un id inválido responde 400", async () => {
    const res = await request(app).get("/posts/abc/comments");

    expect(res.status).toBe(400);
  });

  it("un artículo que no existe responde 404", async () => {
    const res = await request(app).get("/posts/999999/comments");

    expect(res.status).toBe(404);
  });

  it("un borrador responde 404 aunque exista", async () => {
    const res = await request(app).get(`/posts/${borrador.id}/comments`);

    expect(res.status).toBe(404);
  });

  it("límite fuera de rango responde 400", async () => {
    const res = await request(app).get(`/posts/${publicado.id}/comments?limit=51`);

    expect(res.status).toBe(400);
    expect(res.body.errors).toContain("El límite no puede superar 50.");
  });
});

describe("POST /posts/:postId/comments", () => {
  it("sin token responde 401", async () => {
    const res = await request(app)
      .post(`/posts/${publicado.id}/comments`)
      .send({ content: "Hola" });

    expect(res.status).toBe(401);
  });

  it("un lector puede comentar", async () => {
    const res = await comentar(tLector, publicado.id, "  Primer comentario  ");

    expect(res.status).toBe(201);
    expect(res.body.data.id).toEqual(expect.any(Number));

    const guardado = await prisma.comment.findUnique({ where: { id: res.body.data.id } });
    expect(guardado.userId).toBe(lector.id);
    expect(guardado.postId).toBe(publicado.id);
    // Se guarda sin los espacios de los extremos
    expect(guardado.content).toBe("Primer comentario");
  });

  it("un comentario vacío o solo con espacios responde 400", async () => {
    const vacio = await comentar(tLector, publicado.id, "");
    const espacios = await comentar(tLector, publicado.id, "     ");
    const sinCampo = await request(app)
      .post(`/posts/${publicado.id}/comments`)
      .set(bearer(tLector))
      .send({});

    expect(vacio.status).toBe(400);
    expect(espacios.status).toBe(400);
    expect(espacios.body.errors).toContain("El comentario es obligatorio.");
    expect(sinCampo.status).toBe(400);
  });

  it("más de 1000 caracteres responde 400 y 1000 exactos se aceptan", async () => {
    const largo = await comentar(tLector, publicado.id, "a".repeat(1001));
    const justo = await comentar(tLector, publicado.id, "b".repeat(1000));

    expect(largo.status).toBe(400);
    expect(largo.body.errors).toContain("El comentario no puede superar 1000 caracteres.");
    expect(justo.status).toBe(201);
  });

  it("un artículo borrador o inexistente responde 404", async () => {
    const enBorrador = await comentar(tLector, borrador.id, "Hola");
    const inexistente = await comentar(tLector, 999999, "Hola");

    expect(enBorrador.status).toBe(404);
    expect(inexistente.status).toBe(404);
  });

  it("un id inválido responde 400", async () => {
    const res = await comentar(tLector, "abc", "Hola");

    expect(res.status).toBe(400);
  });
});

describe("listado con comentarios", () => {
  let post;

  beforeAll(async () => {
    post = await crearPost(editor.id, "articulo-con-comentarios", "published");
    // Se crean uno tras otro para que el orden por fecha sea estable
    for (const texto of ["uno", "dos", "tres", "cuatro", "cinco"]) {
      await comentar(tLector, post.id, texto);
    }
  });

  it("muestra los más recientes primero, con el nombre del autor y sin su correo", async () => {
    const res = await request(app).get(`/posts/${post.id}/comments`);

    expect(res.status).toBe(200);
    expect(res.body.data.items.map((c) => c.content)).toEqual([
      "cinco",
      "cuatro",
      "tres",
      "dos",
      "uno",
    ]);
    expect(res.body.data.items[0].author).toEqual({ id: lector.id, name: lector.name });
    expect(JSON.stringify(res.body)).not.toContain(lector.email);
    expect(res.body.data.items[0]).not.toHaveProperty("userId");
  });

  it("pagina los resultados", async () => {
    const pagina2 = await request(app).get(`/posts/${post.id}/comments?page=2&limit=2`);

    expect(pagina2.body.data.items.map((c) => c.content)).toEqual(["tres", "dos"]);
    expect(pagina2.body.data.pagination).toEqual({ page: 2, limit: 2, total: 5, totalPages: 3 });

    const pagina3 = await request(app).get(`/posts/${post.id}/comments?page=3&limit=2`);

    expect(pagina3.body.data.items.map((c) => c.content)).toEqual(["uno"]);
  });

  it("una página que no existe devuelve la lista vacía", async () => {
    const res = await request(app).get(`/posts/${post.id}/comments?page=9&limit=2`);

    expect(res.status).toBe(200);
    expect(res.body.data.items).toEqual([]);
    expect(res.body.data.pagination.total).toBe(5);
  });

  it("los comentarios de un artículo no aparecen en otro", async () => {
    const res = await request(app).get(`/posts/${publicado.id}/comments?limit=50`);

    expect(res.body.data.items.map((c) => c.content)).not.toContain("cinco");
  });
});

describe("DELETE /comments/:id", () => {
  async function nuevoComentario(token = tLector, postId = publicado.id) {
    const res = await comentar(token, postId, "Para borrar");
    return res.body.data.id;
  }

  it("sin token responde 401", async () => {
    const id = await nuevoComentario();

    const res = await request(app).delete(`/comments/${id}`);

    expect(res.status).toBe(401);
  });

  it("un id inválido responde 400 y uno inexistente 404", async () => {
    const invalido = await request(app).delete("/comments/abc").set(bearer(tAdmin));
    const inexistente = await request(app).delete("/comments/999999").set(bearer(tAdmin));

    expect(invalido.status).toBe(400);
    expect(inexistente.status).toBe(404);
  });

  it("el autor elimina su propio comentario", async () => {
    const id = await nuevoComentario();

    const res = await request(app).delete(`/comments/${id}`).set(bearer(tLector));

    expect(res.status).toBe(200);
    expect(await prisma.comment.findUnique({ where: { id } })).toBeNull();
  });

  it("otro lector no puede eliminarlo", async () => {
    const id = await nuevoComentario();

    const res = await request(app).delete(`/comments/${id}`).set(bearer(tOtroLector));

    expect(res.status).toBe(403);
    expect(await prisma.comment.findUnique({ where: { id } })).not.toBeNull();
  });

  it("el dueño del artículo elimina comentarios de su artículo", async () => {
    const id = await nuevoComentario();

    const res = await request(app).delete(`/comments/${id}`).set(bearer(tEditor));

    expect(res.status).toBe(200);
  });

  it("un editor que no es dueño del artículo no puede eliminarlo", async () => {
    const id = await nuevoComentario();

    const res = await request(app).delete(`/comments/${id}`).set(bearer(tOtroEditor));

    expect(res.status).toBe(403);
  });

  it("un admin elimina cualquier comentario", async () => {
    const id = await nuevoComentario();

    const res = await request(app).delete(`/comments/${id}`).set(bearer(tAdmin));

    expect(res.status).toBe(200);
  });

  it("un editor puede eliminar su propio comentario en un artículo ajeno", async () => {
    const ajeno = await crearPost(otroEditor.id, "articulo-de-otro", "published");
    const id = await nuevoComentario(tEditor, ajeno.id);

    const res = await request(app).delete(`/comments/${id}`).set(bearer(tEditor));

    expect(res.status).toBe(200);
  });
});

describe("al eliminar el artículo o la cuenta", () => {
  it("eliminar el artículo elimina sus comentarios", async () => {
    const post = await crearPost(editor.id, "articulo-efimero", "published");
    await comentar(tLector, post.id, "Se irá con el artículo");

    await request(app).delete(`/posts/${post.id}`).set(bearer(tEditor));

    expect(await prisma.comment.count({ where: { postId: post.id } })).toBe(0);
  });

  it("eliminar la cuenta de quien comentó elimina sus comentarios", async () => {
    const visitante = await crearUsuario("user");
    const token = await obtenerToken(app, visitante.email);
    await comentar(token, publicado.id, "Se irá con la cuenta");

    const res = await request(app).delete(`/users/${visitante.id}`).set(bearer(tAdmin));

    expect(res.status).toBe(200);
    expect(await prisma.comment.count({ where: { userId: visitante.id } })).toBe(0);
  });
});