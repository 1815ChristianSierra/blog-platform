import { afterEach, describe, expect, it, vi } from "vitest";
import {
  apiGet,
  apiPost,
  apiPostForm,
  primerArreglo,
  primerObjeto,
} from "@/lib/api";

// Respuesta falsa de fetch
function respuesta(cuerpo, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => cuerpo,
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("apiGet", () => {
  it("devuelve ok, status y cuerpo", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({ success: true }));
    vi.stubGlobal("fetch", fetchFalso);

    const res = await apiGet("/api/health");

    expect(res).toEqual({ ok: true, status: 200, cuerpo: { success: true } });
    expect(fetchFalso.mock.calls[0][0]).toBe("http://api.test/api/health");
  });

  it("envía el token como Bearer cuando se indica", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({}));
    vi.stubGlobal("fetch", fetchFalso);

    await apiGet("/users/me", "mi-token");

    expect(fetchFalso.mock.calls[0][1].headers.Authorization).toBe("Bearer mi-token");
  });

  it("no envía Authorization si no hay token", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({}));
    vi.stubGlobal("fetch", fetchFalso);

    await apiGet("/posts");

    expect(fetchFalso.mock.calls[0][1].headers.Authorization).toBeUndefined();
  });

  it("devuelve status 0 si no hay conexión, sin lanzar error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("sin red")));

    const res = await apiGet("/posts");

    expect(res).toEqual({ ok: false, status: 0, cuerpo: null });
  });

  it("devuelve cuerpo null si la respuesta no es JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 502,
        json: async () => {
          throw new Error("no es json");
        },
      })
    );

    const res = await apiGet("/posts");

    expect(res).toEqual({ ok: false, status: 502, cuerpo: null });
  });
});

describe("apiPost", () => {
  it("envía JSON con su Content-Type", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({}, 201));
    vi.stubGlobal("fetch", fetchFalso);

    await apiPost("/auth/login", { email: "a@b.com" });

    const [, opciones] = fetchFalso.mock.calls[0];
    expect(opciones.method).toBe("POST");
    expect(opciones.body).toBe('{"email":"a@b.com"}');
    expect(opciones.headers["Content-Type"]).toBe("application/json");
  });
});

describe("apiPostForm", () => {
  it("no fuerza el Content-Type cuando se envía un archivo", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({}, 201));
    vi.stubGlobal("fetch", fetchFalso);

    const datos = new FormData();
    datos.append("file", new Blob(["x"]), "a.png");
    await apiPostForm("/media", datos, "tok");

    const [, opciones] = fetchFalso.mock.calls[0];
    expect(opciones.body).toBe(datos);
    expect(opciones.headers["Content-Type"]).toBeUndefined();
    expect(opciones.headers.Authorization).toBe("Bearer tok");
  });
});

describe("primerArreglo", () => {
  it("devuelve el arreglo directo", () => {
    expect(primerArreglo([1, 2])).toEqual([1, 2]);
  });

  it("busca el arreglo dentro de un objeto sin importar su nombre", () => {
    expect(primerArreglo({ items: [1], paginacion: { page: 1 } })).toEqual([1]);
  });

  it("devuelve [] si no hay arreglo", () => {
    expect(primerArreglo({ a: 1 })).toEqual([]);
    expect(primerArreglo(null)).toEqual([]);
    expect(primerArreglo("texto")).toEqual([]);
  });
});

describe("primerObjeto", () => {
  it("devuelve el primer objeto que no es arreglo", () => {
    expect(primerObjeto({ posts: [1], paginacion: { page: 1 } })).toEqual({ page: 1 });
  });

  it("devuelve null si no hay objeto", () => {
    expect(primerObjeto({ posts: [1] })).toBeNull();
    expect(primerObjeto([1])).toBeNull();
    expect(primerObjeto(null)).toBeNull();
  });
});