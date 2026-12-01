import { apiGet, primerArreglo, primerObjeto } from "./api";

// Lista de posts publicados, con filtros opcionales
export async function getPosts({ page = 1, limit = 9, category, tag, search } = {}) {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (category) params.set("category", category);
  if (tag) params.set("tag", tag);
  if (search) params.set("search", search);

  const res = await apiGet(`/posts?${params}`);

  // La API responde 404 cuando no hay resultados: no es un error
  if (res.status === 404) return { posts: [], hasNext: false, error: false };
  if (!res.ok) return { posts: [], hasNext: false, error: true };

  const data = res.cuerpo?.data;
  const posts = primerArreglo(data);

  // Si la API informa el total de páginas se usa; si no, se asume que hay
  // otra página cuando esta vino llena
  const paginacion = primerObjeto(data);
  const totalPaginas =
    paginacion?.totalPages ??
    paginacion?.pages ??
    (paginacion?.total ? Math.ceil(paginacion.total / limit) : null);
  const hasNext = totalPaginas ? page < totalPaginas : posts.length === limit;

  return { posts, hasNext, error: false };
}

// Un post publicado por su slug
export async function getPostBySlug(slug) {
  const res = await apiGet(`/posts/slug/${encodeURIComponent(slug)}`);

  if (res.status === 404) return { post: null, error: false };
  if (!res.ok) return { post: null, error: true };

  return { post: res.cuerpo?.data ?? null, error: false };
}