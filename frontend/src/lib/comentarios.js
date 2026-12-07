import { apiGet } from "./api";

export const COMENTARIOS_POR_PAGINA = 10;

// Avisos que se muestran en la sección de comentarios según ?mensaje=
export const MENSAJES_COMENTARIOS = {
  comentado: { ok: true, texto: "Comentario publicado." },
  borrado: { ok: true, texto: "Comentario eliminado." },
  sinpermiso: { ok: false, texto: "No tienes permiso para eliminar ese comentario." },
  error: { ok: false, texto: "No se pudo completar la operación." },
};

// Comentarios de un artículo publicado, los más recientes primero
export async function getComentarios(postId, { page = 1, limit = COMENTARIOS_POR_PAGINA } = {}) {
  const res = await apiGet(`/posts/${postId}/comments?page=${page}&limit=${limit}`);

  if (!res.ok) return { comentarios: [], total: 0, totalPaginas: 0, error: true };

  const data = res.cuerpo?.data;
  return {
    comentarios: Array.isArray(data?.items) ? data.items : [],
    total: data?.pagination?.total ?? 0,
    totalPaginas: data?.pagination?.totalPages ?? 0,
    error: false,
  };
}

// Puede eliminar un comentario su autor, el dueño del artículo o un admin.
// La API vuelve a comprobarlo: esto solo decide si se muestra el botón.
export function puedeEliminarComentario(sesion, comentario, autorPostId) {
  if (!sesion || sesion.id == null) return false;
  return (
    sesion.rol === "admin" ||
    comentario.author?.id === sesion.id ||
    autorPostId === sesion.id
  );
}