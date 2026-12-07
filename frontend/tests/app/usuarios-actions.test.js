import { beforeEach, describe, expect, it, vi } from "vitest";

const redirect = vi.fn((destino) => {
  throw new Error(`REDIRECT:${destino}`);
});
const api = { apiDelete: vi.fn(), apiPost: vi.fn(), apiPut: vi.fn() };
const requerirRol = vi.fn(async () => ({ token: "TOKEN" }));

vi.mock("next/navigation", () => ({ redirect: (d) => redirect(d) }));
vi.mock("@/lib/session", () => ({ requerirRol: (...a) => requerirRol(...a) }));
vi.mock("@/lib/api", () => ({
  apiDelete: (...a) => api.apiDelete(...a),
  apiPost: (...a) => api.apiPost(...a),
  apiPut: (...a) => api.apiPut(...a),
}));

const { actualizarUsuario, crearUsuario, eliminarUsuario } = await import(
  "@/app/panel/usuarios/actions.js"
);

const ok = (data = {}) => ({ ok: true, status: 200, cuerpo: { data } });
const fallo = (status, message, errors) => ({ ok: false, status, cuerpo: { message, errors } });

function formulario(campos) {
  const f = new FormData();
  for (const [nombre, valor] of Object.entries(campos)) f.set(nombre, valor);
  return f;
}

const BASE = {
  name: " Ana Pérez ",
  email: "ana@example.com ",
  password: "Clave12345",
  role: "editor",
  descripcion: "",
  urlfacebook: "",
  urlinstagram: "",
  urlyoutube: "",
};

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

describe("crearUsuario", () => {
  it("solo un admin puede crear usuarios", async () => {
    api.apiPost.mockResolvedValue(ok({ id: 1 }));

    await correr(() => crearUsuario(null, formulario(BASE)));

    expect(requerirRol).toHaveBeenCalledWith("admin");
  });

  it("envía los datos recortados, con la contraseña tal cual, y redirige a la lista", async () => {
    api.apiPost.mockResolvedValue(ok({ id: 1 }));

    const r = await correr(() => crearUsuario(null, formulario(BASE)));

    expect(r).toEqual({ redirect: "/panel/usuarios?mensaje=creado" });
    expect(api.apiPost).toHaveBeenCalledWith(
      "/users",
      {
        name: "Ana Pérez",
        email: "ana@example.com",
        role: "editor",
        descripcion: "",
        urlfacebook: "",
        urlinstagram: "",
        urlyoutube: "",
        password: "Clave12345",
      },
      "TOKEN",
    );
  });

  it("si la API rechaza los datos devuelve los errores y los valores, sin la contraseña", async () => {
    api.apiPost.mockResolvedValue(fallo(409, "Ya existe un usuario con ese email."));

    const r = await correr(() => crearUsuario(null, formulario(BASE)));

    expect(r.errores).toEqual(["Ya existe un usuario con ese email."]);
    expect(r.valores.name).toBe("Ana Pérez");
    expect(r.valores).not.toHaveProperty("password");
    expect(r.intento).toEqual(expect.any(Number));
  });

  it("muestra la lista de errores de validación de la API", async () => {
    api.apiPost.mockResolvedValue(
      fallo(400, "Datos inválidos.", [
        "La contraseña debe tener al menos 8 caracteres.",
        "El email no tiene un formato válido.",
      ]),
    );

    const r = await correr(() => crearUsuario(null, formulario({ ...BASE, password: "123" })));

    expect(r.errores).toHaveLength(2);
  });

  it("sin conexión con la API avisa que no se pudo conectar", async () => {
    api.apiPost.mockResolvedValue({ ok: false, status: 0, cuerpo: null });

    const r = await correr(() => crearUsuario(null, formulario(BASE)));

    expect(r.errores).toEqual(["No se pudo conectar con el servidor."]);
  });

  it("si la API no da detalle usa un mensaje genérico", async () => {
    api.apiPost.mockResolvedValue({ ok: false, status: 500, cuerpo: null });

    const r = await correr(() => crearUsuario(null, formulario(BASE)));

    expect(r.errores).toEqual(["No se pudo guardar el usuario."]);
  });

  it("si la sesión caducó va al login", async () => {
    api.apiPost.mockResolvedValue(fallo(401, "No autorizado."));

    const r = await correr(() => crearUsuario(null, formulario(BASE)));

    expect(r).toEqual({ redirect: "/login" });
  });
});

describe("actualizarUsuario", () => {
  it("con contraseña nueva la envía junto al resto", async () => {
    api.apiPut.mockResolvedValue(ok());

    const r = await correr(() => actualizarUsuario("5", null, formulario(BASE)));

    expect(r).toEqual({ redirect: "/panel/usuarios?mensaje=actualizado" });
    expect(api.apiPut).toHaveBeenCalledWith(
      "/users/5",
      expect.objectContaining({ email: "ana@example.com", password: "Clave12345" }),
      "TOKEN",
    );
  });

  it("sin contraseña nueva no la envía para conservar la actual", async () => {
    api.apiPut.mockResolvedValue(ok());

    await correr(() => actualizarUsuario("5", null, formulario({ ...BASE, password: "" })));

    expect(api.apiPut.mock.calls[0][1]).not.toHaveProperty("password");
  });

  it("los campos vacíos se envían vacíos para que la API los borre", async () => {
    api.apiPut.mockResolvedValue(ok());

    await correr(() =>
      actualizarUsuario("5", null, formulario({ ...BASE, descripcion: "  ", urlfacebook: "" })),
    );

    expect(api.apiPut.mock.calls[0][1]).toMatchObject({ descripcion: "", urlfacebook: "" });
  });

  it("un id inválido redirige con error sin llamar a la API", async () => {
    const r = await correr(() => actualizarUsuario("abc", null, formulario(BASE)));

    expect(r).toEqual({ redirect: "/panel/usuarios?mensaje=error" });
    expect(api.apiPut).not.toHaveBeenCalled();
  });

  it("si la API rechaza el cambio devuelve el error", async () => {
    api.apiPut.mockResolvedValue(fallo(400, "No puedes cambiar tu propio rol."));

    const r = await correr(() => actualizarUsuario("5", null, formulario(BASE)));

    expect(r.errores).toEqual(["No puedes cambiar tu propio rol."]);
    expect(r.valores.email).toBe("ana@example.com");
  });

  it("si la sesión caducó va al login", async () => {
    api.apiPut.mockResolvedValue(fallo(401, "No autorizado."));

    const r = await correr(() => actualizarUsuario("5", null, formulario(BASE)));

    expect(r).toEqual({ redirect: "/login" });
  });
});

describe("eliminarUsuario", () => {
  it("elimina y redirige con el aviso de eliminado", async () => {
    api.apiDelete.mockResolvedValue(ok());

    const r = await correr(() => eliminarUsuario(formulario({ id: "7" })));

    expect(r).toEqual({ redirect: "/panel/usuarios?mensaje=eliminado" });
    expect(api.apiDelete).toHaveBeenCalledWith("/users/7", "TOKEN");
  });

  it("si el usuario tiene artículos (409) avisa que no se puede eliminar", async () => {
    api.apiDelete.mockResolvedValue(
      fallo(409, "No se puede eliminar: este usuario tiene posts asociados."),
    );

    const r = await correr(() => eliminarUsuario(formulario({ id: "7" })));

    expect(r).toEqual({ redirect: "/panel/usuarios?mensaje=conposts" });
  });

  it("cualquier otro fallo redirige con el aviso de error", async () => {
    api.apiDelete.mockResolvedValue(fallo(400, "No puedes eliminar tu propia cuenta."));

    const r = await correr(() => eliminarUsuario(formulario({ id: "7" })));

    expect(r).toEqual({ redirect: "/panel/usuarios?mensaje=error" });
  });

  it("si la sesión caducó va al login", async () => {
    api.apiDelete.mockResolvedValue(fallo(401, "No autorizado."));

    const r = await correr(() => eliminarUsuario(formulario({ id: "7" })));

    expect(r).toEqual({ redirect: "/login" });
  });

  it("un id inválido no llama a la API", async () => {
    const r = await correr(() => eliminarUsuario(formulario({ id: "x" })));

    expect(r).toEqual({ redirect: "/panel/usuarios?mensaje=error" });
    expect(api.apiDelete).not.toHaveBeenCalled();
  });
});