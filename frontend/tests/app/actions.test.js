import { beforeEach, describe, expect, it, vi } from "vitest";

const redirect = vi.fn((destino) => {
  throw new Error(`REDIRECT:${destino}`);
});
const api = {
  apiDelete: vi.fn(),
  apiPost: vi.fn(),
  apiPostForm: vi.fn(),
  apiPut: vi.fn(),
};

vi.mock("next/navigation", () => ({ redirect: (d) => redirect(d) }));
vi.mock("@/lib/session", () => ({
  requerirRol: vi.fn(async () => ({ token: "TOKEN" })),
}));
vi.mock("@/lib/api", () => ({
  apiDelete: (...a) => api.apiDelete(...a),
  apiPost: (...a) => api.apiPost(...a),
  apiPostForm: (...a) => api.apiPostForm(...a),
  apiPut: (...a) => api.apiPut(...a),
}));

const { actualizarPost, crearPost } = await import("@/app/panel/actions.js");

const ok = (data = {}) => ({ ok: true, status: 200, cuerpo: { data } });
const fallo = (message, status = 400) => ({ ok: false, status, cuerpo: { message } });

function formulario(extra = {}, imagen = null) {
  const f = new FormData();
  f.set("title", "Título");
  f.set("content", "Contenido");
  f.set("status", "draft");
  f.set("featuredImage", extra.featuredImage ?? "");
  if (extra.quitarImagen) f.set("quitarImagen", "on");
  if (imagen) f.set("imagen", imagen);
  return f;
}

const png = (tipo = "image/png", bytes = 8) =>
  new File([new Uint8Array(bytes)], "foto.png", { type: tipo });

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

describe("crearPost", () => {
  it("sin imagen crea el post y redirige", async () => {
    api.apiPost.mockResolvedValue(ok({ id: 7 }));
    const r = await correr(() => crearPost(null, formulario()));

    expect(r).toEqual({ redirect: "/panel?mensaje=creado" });
    expect(api.apiPostForm).not.toHaveBeenCalled();
    expect(api.apiPut).not.toHaveBeenCalled();
  });

  it("con imagen: crea el post, sube la imagen con su postId y la deja como destacada", async () => {
    api.apiPost.mockResolvedValue(ok({ id: 7 }));
    api.apiPostForm.mockResolvedValue(ok({ id: 3, filePath: "/uploads/a.png" }));
    api.apiPut.mockResolvedValue(ok());

    const r = await correr(() => crearPost(null, formulario({}, png())));

    expect(r).toEqual({ redirect: "/panel?mensaje=creado" });
    const datos = api.apiPostForm.mock.calls[0][1];
    expect(datos.get("postId")).toBe("7");
    expect(api.apiPut.mock.calls[0][0]).toBe("/posts/7");
    expect(api.apiPut.mock.calls[0][1].featuredImage).toBe("/uploads/a.png");
    expect(api.apiDelete).not.toHaveBeenCalled();
  });

  it("una imagen inválida se rechaza sin crear el post", async () => {
    const r = await correr(() => crearPost(null, formulario({}, png("application/pdf"))));

    expect(r.errores).toEqual(["La imagen debe ser JPG, PNG, WEBP o GIF."]);
    expect(api.apiPost).not.toHaveBeenCalled();
  });

  it("si falla la subida se elimina el post recién creado", async () => {
    api.apiPost.mockResolvedValue(ok({ id: 7 }));
    api.apiPostForm.mockResolvedValue(fallo("Error al subir."));
    api.apiDelete.mockResolvedValue(ok());

    const r = await correr(() => crearPost(null, formulario({}, png())));

    expect(r.errores).toEqual(["Error al subir."]);
    expect(api.apiDelete).toHaveBeenCalledTimes(1);
    expect(api.apiDelete).toHaveBeenCalledWith("/posts/7", "TOKEN");
  });

  it("si falla el guardado con la imagen se borran la imagen y el post", async () => {
    api.apiPost.mockResolvedValue(ok({ id: 7 }));
    api.apiPostForm.mockResolvedValue(ok({ id: 3, filePath: "/uploads/a.png" }));
    api.apiPut.mockResolvedValue(fallo("No se pudo guardar."));
    api.apiDelete.mockResolvedValue(ok());

    const r = await correr(() => crearPost(null, formulario({}, png())));

    expect(r.errores).toEqual(["No se pudo guardar."]);
    expect(api.apiDelete).toHaveBeenCalledWith("/media/3", "TOKEN");
    expect(api.apiDelete).toHaveBeenCalledWith("/posts/7", "TOKEN");
  });

  it("si falla la creación del post no se sube nada", async () => {
    api.apiPost.mockResolvedValue(fallo("Ya existe un post con ese slug.", 409));
    const r = await correr(() => crearPost(null, formulario({}, png())));

    expect(r.errores).toEqual(["Ya existe un post con ese slug."]);
    expect(api.apiPostForm).not.toHaveBeenCalled();
  });
});

describe("actualizarPost", () => {
  it("sin cambios de imagen conserva la imagen actual", async () => {
    api.apiPut.mockResolvedValue(ok());
    const r = await correr(() =>
      actualizarPost(5, null, formulario({ featuredImage: "/uploads/vieja.png" })),
    );

    expect(r).toEqual({ redirect: "/panel?mensaje=actualizado" });
    expect(api.apiPut.mock.calls[0][1].featuredImage).toBe("/uploads/vieja.png");
  });

  it("al marcar quitar la imagen envía featuredImage null", async () => {
    api.apiPut.mockResolvedValue(ok());
    await correr(() =>
      actualizarPost(
        5,
        null,
        formulario({ featuredImage: "/uploads/vieja.png", quitarImagen: true }),
      ),
    );

    expect(api.apiPut.mock.calls[0][1].featuredImage).toBeNull();
  });

  it("si se elige una imagen nueva, tiene prioridad sobre quitar", async () => {
    api.apiPostForm.mockResolvedValue(ok({ id: 4, filePath: "/uploads/nueva.png" }));
    api.apiPut.mockResolvedValue(ok());

    await correr(() =>
      actualizarPost(
        5,
        null,
        formulario({ featuredImage: "/uploads/vieja.png", quitarImagen: true }, png()),
      ),
    );

    expect(api.apiPostForm.mock.calls[0][1].get("postId")).toBe("5");
    expect(api.apiPut.mock.calls[0][1].featuredImage).toBe("/uploads/nueva.png");
  });

  it("si falla el guardado se borra la imagen nueva", async () => {
    api.apiPostForm.mockResolvedValue(ok({ id: 4, filePath: "/uploads/nueva.png" }));
    api.apiPut.mockResolvedValue(fallo("Ya existe un post con ese slug.", 409));
    api.apiDelete.mockResolvedValue(ok());

    const r = await correr(() =>
      actualizarPost(5, null, formulario({ featuredImage: "/uploads/vieja.png" }, png())),
    );

    expect(r.errores).toEqual(["Ya existe un post con ese slug."]);
    expect(api.apiDelete).toHaveBeenCalledWith("/media/4", "TOKEN");
    // Se conserva la imagen que ya tenía
    expect(r.valores.featuredImage).toBe("/uploads/vieja.png");
  });

  it("si falla la subida no se actualiza el post", async () => {
    api.apiPostForm.mockResolvedValue(fallo("Error al subir."));
    const r = await correr(() => actualizarPost(5, null, formulario({}, png())));

    expect(r.errores).toEqual(["Error al subir."]);
    expect(api.apiPut).not.toHaveBeenCalled();
  });

  it("un id inválido redirige con error", async () => {
    const r = await correr(() => actualizarPost("abc", null, formulario()));
    expect(r).toEqual({ redirect: "/panel?mensaje=error" });
  });
});