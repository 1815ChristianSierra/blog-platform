"use server";

import { redirect } from "next/navigation";
import { apiDelete, apiPost } from "@/lib/api";
import { getSession } from "@/lib/session";

// Mismo formato que acepta la API para los slugs: así nunca se arma una ruta rara
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// ── Helpers (no se exportan: un archivo "use server" solo exporta acciones) ──

// Convierte la respuesta de error de la API en una lista de mensajes
function erroresDe(res) {
  if (res.status === 0) return ["No se pudo conectar con el servidor."];
  const errores = res.cuerpo?.errors;
  if (Array.isArray(errores) && errores.length > 0) return errores;
  return [res.cuerpo?.message ?? "No se pudo publicar el comentario."];
}

// Vuelve a la sección de comentarios del artículo con un aviso
function volver(slug, mensaje) {
  redirect(`/posts/${slug}?mensaje=${mensaje}#comentarios`);
}

// ── Acciones ─────────────────────────────────────────────────────────────────

// Se usa con useActionState; el slug y el id llegan fijados con bind:
// (slug, postId, estadoPrevio, formData)
export async function comentar(slug, postId, estadoPrevio, formData) {
  const sesion = await getSession();
  if (!sesion) redirect("/login");

  if (!SLUG.test(String(slug)) || !/^\d+$/.test(String(postId))) redirect("/");

  const content = String(formData.get("content") ?? "").trim();
  const res = await apiPost(`/posts/${postId}/comments`, { content }, sesion.token);

  if (res.status === 401) redirect("/login");
  // intento cambia en cada envío para que el formulario recargue su texto
  if (!res.ok) return { valores: { content }, errores: erroresDe(res), intento: Date.now() };

  // redirect lanza una excepción interna: va siempre al final
  volver(slug, "comentado");
}

// Llega de un formulario con los campos ocultos id y slug
export async function eliminarComentario(formData) {
  const sesion = await getSession();
  if (!sesion) redirect("/login");

  const slug = String(formData.get("slug") ?? "");
  if (!SLUG.test(slug)) redirect("/");

  const id = String(formData.get("id") ?? "");
  if (!/^\d+$/.test(id)) volver(slug, "error");

  const res = await apiDelete(`/comments/${id}`, sesion.token);

  if (res.status === 401) redirect("/login");
  if (res.ok) volver(slug, "borrado");
  if (res.status === 403) volver(slug, "sinpermiso");
  volver(slug, "error");
}