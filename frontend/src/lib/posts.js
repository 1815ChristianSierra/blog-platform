import { apiGet } from "./api";

// Devuelve el primer arreglo que haya dentro de data, sin importar cómo se llame
// (data puede ser el arreglo directo o un objeto con la lista y la paginación)
function primerArreglo(data) {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    return Object.values(data).find(Array.isArray) ?? [];
  }
  return [];
}

// Lista de posts publicados
export async function getPosts({ page = 1, limit = 9 } = {}) {
  const res = await apiGet(`/posts?page=${page}&limit=${limit}`);

  // La API responde 404 cuando no hay posts: no es un error
  if (res.status === 404) return { posts: [], error: false };
  if (!res.ok) return { posts: [], error: true };

  return { posts: primerArreglo(res.cuerpo?.data), error: false };
}

// Un post publicado por su slug
export async function getPostBySlug(slug) {
  const res = await apiGet(`/posts/slug/${encodeURIComponent(slug)}`);

  if (res.status === 404) return { post: null, error: false };
  if (!res.ok) return { post: null, error: true };

  return { post: res.cuerpo?.data ?? null, error: false };
}