import { afterEach, describe, expect, it, vi } from "vitest";
import { getPostBySlug, getPosts } from "@/lib/posts";

function respuesta(cuerpo, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => cuerpo };
}

// Crea n posts de mentira
const posts = (n) => Array.from({ length: n }, (_, i) => ({ id: i + 1, slug: `p-${i + 1}` }));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getPosts", () => {
  it("pide la página y el límite, y los filtros que se indiquen", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({ data: [] }));
    vi.stubGlobal("fetch", fetchFalso);

    await getPosts({ page: 2, limit: 9, category: "nodejs", search: "react" });

    const url = fetchFalso.mock.calls[0][0];
    expect(url).toContain("page=2");
    expect(url).toContain("limit=9");
    expect(url).toContain("category=nodejs");
    expect(url).toContain("search=react");
    expect(url).not.toContain("tag=");
  });

  it("un 404 es una lista vacía, no un error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({}, 404)));

    expect(await getPosts()).toEqual({ posts: [], hasNext: false, error: false });
  });

  it("un 500 se reporta como error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({}, 500)));

    expect(await getPosts()).toEqual({ posts: [], hasNext: false, error: true });
  });

  it("usa el total de páginas de la API para saber si hay siguiente", async () => {
    const cuerpo = { data: { posts: posts(9), paginacion: { totalPages: 3 } } };
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta(cuerpo)));

    const pagina1 = await getPosts({ page: 1, limit: 9 });
    const pagina3 = await getPosts({ page: 3, limit: 9 });

    expect(pagina1.hasNext).toBe(true);
    expect(pagina3.hasNext).toBe(false);
  });

  it("sin datos de paginación, hay siguiente solo si la página vino llena", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({ data: posts(9) })));
    expect((await getPosts({ limit: 9 })).hasNext).toBe(true);

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({ data: posts(4) })));
    expect((await getPosts({ limit: 9 })).hasNext).toBe(false);
  });
});

describe("getPostBySlug", () => {
  it("devuelve el post cuando existe", async () => {
    const fetchFalso = vi.fn().mockResolvedValue(respuesta({ data: { id: 1, title: "Hola" } }));
    vi.stubGlobal("fetch", fetchFalso);

    const res = await getPostBySlug("hola mundo");

    expect(res).toEqual({ post: { id: 1, title: "Hola" }, error: false });
    expect(fetchFalso.mock.calls[0][0]).toBe("http://api.test/posts/slug/hola%20mundo");
  });

  it("un 404 devuelve post null sin error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({}, 404)));

    expect(await getPostBySlug("no-existe")).toEqual({ post: null, error: false });
  });

  it("un fallo del servidor se reporta como error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(respuesta({}, 500)));

    expect(await getPostBySlug("x")).toEqual({ post: null, error: true });
  });
});