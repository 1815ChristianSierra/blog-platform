import { beforeEach, describe, expect, it, vi } from "vitest";

const redirect = vi.fn((destino) => {
  throw new Error(`REDIRECT:${destino}`);
});
const api = { apiDelete: vi.fn(), apiPost: vi.fn(), apiPut: vi.fn() };

vi.mock("next/navigation", () => ({ redirect: (d) => redirect(d) }));
vi.mock("@/lib/session", () => ({
  requerirRol: vi.fn(async () => ({ token: "TOKEN" })),
}));
vi.mock("@/lib/api", () => ({
  apiDelete: (...a) => api.apiDelete(...a),
  apiPost: (...a) => api.apiPost(...a),
  apiPut: (...a) => api.apiPut(...a),
}));

const { actualizarElemento, crearElemento, eliminarElemento } = await import(
  "@/app/panel/catalogos/actions.js"
);

const ok = (data = {}) => ({ ok: true, status: 200, cuerpo: { data } });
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
});

describe("crearElemento", () => {
  it("una categoría se envía con su descripción y redirige a la lista", async () => {
    api.apiPost.mockResolvedValue(ok({ id: 1 }));

    const r = await correr(() =>
      crearElemento("categorias", null, formulario({ name: " Redes ", slug: "", description: "Todo sobre redes" })),
    );

    expect(r).toEqual({ redirect: "/panel/categorias?mensaje=creado" });
    expect(api.apiPost).toHaveBeenCalledWith(
      "/categories",
      { name: "Redes", description: "Todo sobre redes" },
      "TOKEN",
    );
  });

  it("una etiqueta no envía descripción y respeta el slug indicado", async () => {
    api.apiPost.mockResolvedValue(ok({ id: 1 }));

    const r = await correr(() =>
      crearElemento("etiquetas", null, formulario({ name: "Node", slug: "node-js", description: "ignorada" })),
    );

    expect(r).toEqual({ redirect: "/panel/etiquetas?mensaje=creado" });
    expect(api.apiPost).toHaveBeenCalledWith("/tags", { name: "Node", slug: "node-js" }, "TOKEN");
  });

  it("si la API rechaza los datos devuelve los errores y los valores escritos", async () => {
    api.apiPost.mockResolvedValue(fallo(409, "Ya existe una categoría con ese slug."));

    const r = await correr(() =>
      crearElemento("categorias", null, formulario({ name: "Redes", slug: "redes", description: "" })),
    );

    expect(r.errores).toEqual(["Ya existe una categoría con ese slug."]);
    expect(r.valores).toEqual({ name: "Redes", slug: "redes", description: "" });
  });

  it("muestra la lista de errores de validación de la API", async () => {
    api.apiPost.mockResolvedValue(fallo(400, "Datos inválidos.", ["El nombre es obligatorio."]));

    const r = await correr(() => crearElemento("etiquetas", null, formulario({ name: "" })));

    expect(r.errores).toEqual(["El nombre es obligatorio."]);
  });

  it("sin conexión con la API avisa que no se pudo conectar", async () => {
    api.apiPost.mockResolvedValue({ ok: false, status: 0, cuerpo: null });

    const r = await correr(() => crearElemento("etiquetas", null, formulario({ name: "Node" })));

    expect(r.errores).toEqual(["No se pudo conectar con el servidor."]);
  });

  it("si la sesión caducó va al login", async () => {
    api.apiPost.mockResolvedValue(fallo(401, "No autorizado."));

    const r = await correr(() => crearElemento("etiquetas", null, formulario({ name: "Node" })));

    expect(r).toEqual({ redirect: "/login" });
  });

  it("un tipo desconocido vuelve al panel sin llamar a la API", async () => {
    const r = await correr(() => crearElemento("usuarios", null, formulario({ name: "x" })));

    expect(r).toEqual({ redirect: "/panel" });
    expect(api.apiPost).not.toHaveBeenCalled();
  });
});

describe("actualizarElemento", () => {
  it("actualiza por id y redirige a la lista", async () => {
    api.apiPut.mockResolvedValue(ok());

    const r = await correr(() =>
      actualizarElemento("categorias", "5", null, formulario({ name: "Redes", slug: "redes", description: "" })),
    );

    expect(r).toEqual({ redirect: "/panel/categorias?mensaje=actualizado" });
    expect(api.apiPut).toHaveBeenCalledWith(
      "/categories/5",
      { name: "Redes", slug: "redes", description: "" },
      "TOKEN",
    );
  });

  it("un id inválido redirige con error sin llamar a la API", async () => {
    const r = await correr(() =>
      actualizarElemento("etiquetas", "abc", null, formulario({ name: "Node" })),
    );

    expect(r).toEqual({ redirect: "/panel/etiquetas?mensaje=error" });
    expect(api.apiPut).not.toHaveBeenCalled();
  });

  it("si la API rechaza el cambio devuelve el error", async () => {
    api.apiPut.mockResolvedValue(fallo(409, "Ya existe una etiqueta con ese slug."));

    const r = await correr(() =>
      actualizarElemento("etiquetas", "5", null, formulario({ name: "Node", slug: "otra" })),
    );

    expect(r.errores).toEqual(["Ya existe una etiqueta con ese slug."]);
  });

  it("un tipo desconocido vuelve al panel", async () => {
    const r = await correr(() => actualizarElemento("usuarios", "5", null, formulario({ name: "x" })));

    expect(r).toEqual({ redirect: "/panel" });
  });
});

describe("eliminarElemento", () => {
  it("elimina y redirige con el aviso de eliminado", async () => {
    api.apiDelete.mockResolvedValue(ok());

    const r = await correr(() => eliminarElemento(formulario({ tipo: "categorias", id: "7" })));

    expect(r).toEqual({ redirect: "/panel/categorias?mensaje=eliminado" });
    expect(api.apiDelete).toHaveBeenCalledWith("/categories/7", "TOKEN");
  });

  it("si no es admin la API responde 403 y se avisa que no tiene permiso", async () => {
    api.apiDelete.mockResolvedValue(fallo(403, "Sin permiso."));

    const r = await correr(() => eliminarElemento(formulario({ tipo: "etiquetas", id: "7" })));

    expect(r).toEqual({ redirect: "/panel/etiquetas?mensaje=sinpermiso" });
  });

  it("cualquier otro fallo redirige con el aviso de error", async () => {
    api.apiDelete.mockResolvedValue(fallo(500, "Error."));

    const r = await correr(() => eliminarElemento(formulario({ tipo: "etiquetas", id: "7" })));

    expect(r).toEqual({ redirect: "/panel/etiquetas?mensaje=error" });
  });

  it("si la sesión caducó va al login", async () => {
    api.apiDelete.mockResolvedValue(fallo(401, "No autorizado."));

    const r = await correr(() => eliminarElemento(formulario({ tipo: "etiquetas", id: "7" })));

    expect(r).toEqual({ redirect: "/login" });
  });

  it("un id inválido o un tipo desconocido no llaman a la API", async () => {
    const idMalo = await correr(() => eliminarElemento(formulario({ tipo: "etiquetas", id: "x" })));
    const tipoMalo = await correr(() => eliminarElemento(formulario({ tipo: "usuarios", id: "7" })));

    expect(idMalo).toEqual({ redirect: "/panel/etiquetas?mensaje=error" });
    expect(tipoMalo).toEqual({ redirect: "/panel" });
    expect(api.apiDelete).not.toHaveBeenCalled();
  });
});