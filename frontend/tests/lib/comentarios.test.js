import { afterEach, describe, expect, it, vi } from "vitest";
import {
  COMENTARIOS_POR_PAGINA,
  MENSAJES_COMENTARIOS,
  getComentarios,
  puedeEliminarComentario,
} from "@/lib/comentarios";

function respuesta(cuerpo, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => cuerpo };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getComentarios", () => {
  it("pide la página y el límite del artículo indicado", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({ data: { items: [], pagination: {} } }));
    vi.stubGlobal("fetch", fetchFalso);

    await getComentarios(7, { page: 3, limit: 5 });

    const url = fetchFalso.mock.calls[0][0];
    expect(url).toContain("/posts/7/comments");
    expect(url).toContain("page=3");
    expect(url).toContain("limit=5");
  });

  it("por defecto pide la primera página con el límite estándar", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({ data: { items: [], pagination: {} } }));
    vi.stubGlobal("fetch", fetchFalso);

    await getComentarios(7);

    const url = fetchFalso.mock.calls[0][0];
    expect(url).toContain("page=1");
    expect(url).toContain(`limit=${COMENTARIOS_POR_PAGINA}`);
  });

  it("devuelve los comentarios y los totales que informa la API", async () => {
    const items = [{ id: 1, content: "Hola" }];
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          respuesta({ data: { items, pagination: { total: 11, totalPages: 2 } } }),
        ),
    );

    expect(await getComentarios(7)).toEqual({
      comentarios: items,
      total: 11,
      totalPaginas: 2,
      error: false,
    });
  });

  it("un artículo sin comentarios no es un error", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          respuesta({ data: { items: [], pagination: { total: 0, totalPages: 0 } } }),
        ),
    );

    expect(await getComentarios(7)).toEqual({
      comentarios: [],
      total: 0,
      totalPaginas: 0,
      error: false,
    });
  });

  it("si la API falla se reporta como error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({}, 500)));

    expect(await getComentarios(7)).toEqual({
      comentarios: [],
      total: 0,
      totalPaginas: 0,
      error: true,
    });
  });

  it("si el artículo no existe (404) también se reporta como error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({}, 404)));

    expect((await getComentarios(7)).error).toBe(true);
  });

  it("si no hay conexión se reporta como error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("sin red")));

    expect((await getComentarios(7)).error).toBe(true);
  });

  it("una respuesta sin la forma esperada no rompe nada", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({ data: null })));

    expect(await getComentarios(7)).toEqual({
      comentarios: [],
      total: 0,
      totalPaginas: 0,
      error: false,
    });
  });
});

describe("puedeEliminarComentario", () => {
  const comentario = { id: 1, author: { id: 10, name: "Ana" } };

  it("sin sesión nadie elimina", () => {
    expect(puedeEliminarComentario(null, comentario, 20)).toBe(false);
  });

  it("una sesión sin id no elimina aunque el artículo no tenga dueño conocido", () => {
    expect(puedeEliminarComentario({ rol: "user" }, comentario, undefined)).toBe(false);
  });

  it("el autor del comentario puede eliminarlo", () => {
    expect(puedeEliminarComentario({ id: 10, rol: "user" }, comentario, 20)).toBe(true);
  });

  it("el dueño del artículo puede eliminarlo", () => {
    expect(puedeEliminarComentario({ id: 20, rol: "editor" }, comentario, 20)).toBe(true);
  });

  it("un admin puede eliminar cualquiera", () => {
    expect(puedeEliminarComentario({ id: 99, rol: "admin" }, comentario, 20)).toBe(true);
  });

  it("otro usuario no puede", () => {
    expect(puedeEliminarComentario({ id: 30, rol: "user" }, comentario, 20)).toBe(false);
    expect(puedeEliminarComentario({ id: 31, rol: "editor" }, comentario, 20)).toBe(false);
  });

  it("si el autor fue eliminado solo pueden el dueño del artículo o un admin", () => {
    const huerfano = { id: 2, author: null };

    expect(puedeEliminarComentario({ id: 30, rol: "user" }, huerfano, 20)).toBe(false);
    expect(puedeEliminarComentario({ id: 20, rol: "editor" }, huerfano, 20)).toBe(true);
  });
});

describe("MENSAJES_COMENTARIOS", () => {
  it("los avisos de éxito y de error se distinguen por ok", () => {
    expect(MENSAJES_COMENTARIOS.comentado.ok).toBe(true);
    expect(MENSAJES_COMENTARIOS.borrado.ok).toBe(true);
    expect(MENSAJES_COMENTARIOS.sinpermiso.ok).toBe(false);
    expect(MENSAJES_COMENTARIOS.error.ok).toBe(false);
  });
});