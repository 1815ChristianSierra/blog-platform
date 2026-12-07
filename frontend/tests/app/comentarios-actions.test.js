import { beforeEach, describe, expect, it, vi } from "vitest";

const redirect = vi.fn((destino) => {
  throw new Error(`REDIRECT:${destino}`);
});
const api = { apiDelete: vi.fn(), apiPost: vi.fn() };
const getSession = vi.fn();

vi.mock("next/navigation", () => ({ redirect: (d) => redirect(d) }));
vi.mock("@/lib/session", () => ({ getSession: () => getSession() }));
vi.mock("@/lib/api", () => ({
  apiDelete: (...a) => api.apiDelete(...a),
  apiPost: (...a) => api.apiPost(...a),
}));

const { comentar, eliminarComentario } = await import("@/app/posts/[slug]/actions.js");

const ok = () => ({ ok: true, status: 200, cuerpo: { data: {} } });
const fallo = (status, message, errors) => ({ ok: false, status, cuerpo: { message, errors } });

function formulario(campos) {
  const f = new FormData();
  for (const [nombre, valor] of Object.entries(campos)) f.set(nombre, valor);
  return f;
}

// Ejecuta la acción y devuelve su resultado o el destino del redirect
async function correr(fn) {
  try {
    return await fn();
  } catch (e) {
    if (String(e.message).startsWith("REDIRECT:")) return { redirect: e.message.slice(9) };
    throw e;
  }
}

beforeEach(() => {
  vi.clearAllMocks();
  getSession.mockResolvedValue({ token: "TOKEN", id: 3, rol: "user" });
});

describe("comentar", () => {
  it("envía el comentario recortado y vuelve a la sección de comentarios", async () => {
    api.apiPost.mockResolvedValue(ok());

    const r = await correr(() =>
      comentar("mi-articulo", "7", null, formulario({ content: "  Muy bueno  " })),
    );

    expect(r).toEqual({ redirect: "/posts/mi-articulo?mensaje=comentado#comentarios" });
    expect(api.apiPost).toHaveBeenCalledWith("/posts/7/comments", { content: "Muy bueno" }, "TOKEN");
  });

  it("sin sesión va al login y no llama a la API", async () => {
    getSession.mockResolvedValue(null);

    const r = await correr(() => comentar("mi-articulo", "7", null, formulario({ content: "Hola" })));

    expect(r).toEqual({ redirect: "/login" });
    expect(api.apiPost).not.toHaveBeenCalled();
  });

  it("un slug o un id raros vuelven a la portada sin llamar a la API", async () => {
    const slugMalo = await correr(() =>
      comentar("../admin", "7", null, formulario({ content: "Hola" })),
    );
    const idMalo = await correr(() =>
      comentar("mi-articulo", "abc", null, formulario({ content: "Hola" })),
    );

    expect(slugMalo).toEqual({ redirect: "/" });
    expect(idMalo).toEqual({ redirect: "/" });
    expect(api.apiPost).not.toHaveBeenCalled();
  });

  it("si la API rechaza el comentario devuelve el error y lo que se escribió", async () => {
    api.apiPost.mockResolvedValue(fallo(400, "Datos inválidos.", ["El comentario es obligatorio."]));

    const r = await correr(() => comentar("mi-articulo", "7", null, formulario({ content: "   " })));

    expect(r.errores).toEqual(["El comentario es obligatorio."]);
    expect(r.valores).toEqual({ content: "" });
    expect(r.intento).toEqual(expect.any(Number));
  });

  it("si la API no da detalle usa el mensaje que trae o uno genérico", async () => {
    api.apiPost.mockResolvedValueOnce(fallo(404, "Artículo no encontrado."));
    api.apiPost.mockResolvedValueOnce({ ok: false, status: 500, cuerpo: null });

    const r1 = await correr(() => comentar("mi-articulo", "7", null, formulario({ content: "Hola" })));
    const r2 = await correr(() => comentar("mi-articulo", "7", null, formulario({ content: "Hola" })));

    expect(r1.errores).toEqual(["Artículo no encontrado."]);
    expect(r2.errores).toEqual(["No se pudo publicar el comentario."]);
  });

  it("sin conexión con la API avisa que no se pudo conectar", async () => {
    api.apiPost.mockResolvedValue({ ok: false, status: 0, cuerpo: null });

    const r = await correr(() => comentar("mi-articulo", "7", null, formulario({ content: "Hola" })));

    expect(r.errores).toEqual(["No se pudo conectar con el servidor."]);
  });

  it("si la sesión caducó va al login", async () => {
    api.apiPost.mockResolvedValue(fallo(401, "No autorizado."));

    const r = await correr(() => comentar("mi-articulo", "7", null, formulario({ content: "Hola" })));

    expect(r).toEqual({ redirect: "/login" });
  });
});

describe("eliminarComentario", () => {
  it("elimina y vuelve a la sección de comentarios con el aviso", async () => {
    api.apiDelete.mockResolvedValue(ok());

    const r = await correr(() => eliminarComentario(formulario({ id: "12", slug: "mi-articulo" })));

    expect(r).toEqual({ redirect: "/posts/mi-articulo?mensaje=borrado#comentarios" });
    expect(api.apiDelete).toHaveBeenCalledWith("/comments/12", "TOKEN");
  });

  it("sin sesión va al login", async () => {
    getSession.mockResolvedValue(null);

    const r = await correr(() => eliminarComentario(formulario({ id: "12", slug: "mi-articulo" })));

    expect(r).toEqual({ redirect: "/login" });
    expect(api.apiDelete).not.toHaveBeenCalled();
  });

  it("un slug raro vuelve a la portada sin llamar a la API", async () => {
    const r = await correr(() =>
      eliminarComentario(formulario({ id: "12", slug: "https://malo.example" })),
    );

    expect(r).toEqual({ redirect: "/" });
    expect(api.apiDelete).not.toHaveBeenCalled();
  });

  it("un id inválido avisa del error sin llamar a la API", async () => {
    const r = await correr(() => eliminarComentario(formulario({ id: "x", slug: "mi-articulo" })));

    expect(r).toEqual({ redirect: "/posts/mi-articulo?mensaje=error#comentarios" });
    expect(api.apiDelete).not.toHaveBeenCalled();
  });

  it("sin permiso (403) lo avisa", async () => {
    api.apiDelete.mockResolvedValue(fallo(403, "Sin permiso."));

    const r = await correr(() => eliminarComentario(formulario({ id: "12", slug: "mi-articulo" })));

    expect(r).toEqual({ redirect: "/posts/mi-articulo?mensaje=sinpermiso#comentarios" });
  });

  it("cualquier otro fallo avisa del error", async () => {
    api.apiDelete.mockResolvedValue(fallo(500, "Error."));

    const r = await correr(() => eliminarComentario(formulario({ id: "12", slug: "mi-articulo" })));

    expect(r).toEqual({ redirect: "/posts/mi-articulo?mensaje=error#comentarios" });
  });

  it("si la sesión caducó durante la operación va al login", async () => {
    api.apiDelete.mockResolvedValue(fallo(401, "No autorizado."));

    const r = await correr(() => eliminarComentario(formulario({ id: "12", slug: "mi-articulo" })));

    expect(r).toEqual({ redirect: "/login" });
  });
});