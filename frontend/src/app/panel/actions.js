"use server";

import { redirect } from "next/navigation";
import { apiDelete, apiPost, apiPostForm, apiPut } from "@/lib/api";
import { requerirRol } from "@/lib/session";

const TIPOS_IMAGEN = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_BYTES = 10 * 1024 * 1024; // 10 MB, igual que el backend

// ── Helpers (no se exportan: un archivo "use server" solo exporta acciones) ──

// Lee el formulario y lo deja como un objeto simple
function leerFormulario(formData) {
  const texto = (nombre) => String(formData.get(nombre) ?? "").trim();
  const ids = (nombre) =>
    formData
      .getAll(nombre)
      .map(Number)
      .filter((n) => Number.isInteger(n) && n > 0);

  return {
    title: texto("title"),
    slug: texto("slug"),
    summary: texto("summary"),
    content: String(formData.get("content") ?? ""),
    status: texto("status"),
    publishedAt: texto("publishedAt"),
    featuredImage: texto("featuredImage"),
    categoryIds: ids("categoryIds"),
    tagIds: ids("tagIds"),
  };
}

// Arma el cuerpo que espera la API; los campos opcionales vacíos se omiten
function armarCuerpo(v) {
  const cuerpo = {
    title: v.title,
    content: v.content,
    status: v.status,
    categoryIds: v.categoryIds,
    tagIds: v.tagIds,
  };
  if (v.slug) cuerpo.slug = v.slug;
  if (v.summary) cuerpo.summary = v.summary;
  if (v.featuredImage) cuerpo.featuredImage = v.featuredImage;
  // Al publicar: se conserva la fecha original o se usa la de ahora
  if (v.status === "published") {
    cuerpo.publishedAt = v.publishedAt || new Date().toISOString();
  }
  return cuerpo;
}

// Convierte la respuesta de error de la API en una lista de mensajes
function erroresDe(res) {
  if (res.status === 0) return ["No se pudo conectar con el servidor."];
  const errores = res.cuerpo?.errors;
  if (Array.isArray(errores) && errores.length > 0) return errores;
  return [res.cuerpo?.message ?? "No se pudo guardar el artículo."];
}

// Sube la imagen a POST /media. Devuelve { ruta } o { error }.
async function subirImagen(archivo, token, postId) {
  if (!TIPOS_IMAGEN.includes(archivo.type)) {
    return { error: "La imagen debe ser JPG, PNG, WEBP o GIF." };
  }
  if (archivo.size > MAX_BYTES) {
    return { error: "La imagen supera el máximo de 10 MB." };
  }

  const datos = new FormData();
  if (postId) datos.append("postId", String(postId));
  datos.append("file", archivo);

  const res = await apiPostForm("/media", datos, token);
  if (!res.ok) return { error: erroresDe(res).join(" ") };

  const ruta = res.cuerpo?.data?.filePath;
  return ruta ? { ruta } : { error: "La API no devolvió la ruta de la imagen." };
}

// Si el formulario trae una imagen nueva, la sube y deja su ruta en valores.
// Devuelve un mensaje de error o null.
async function procesarImagen(formData, valores, token, postId) {
  const imagen = formData.get("imagen");
  if (!(imagen instanceof File) || imagen.size === 0) return null;

  const subida = await subirImagen(imagen, token, postId);
  if (subida.error) return subida.error;

  valores.featuredImage = subida.ruta;
  return null;
}

// ── Acciones ─────────────────────────────────────────────────────────────────

// Se usa con useActionState: (estadoPrevio, formData)
export async function crearPost(estadoPrevio, formData) {
  const sesion = await requerirRol("admin", "editor");
  const valores = leerFormulario(formData);

  const errorImagen = await procesarImagen(formData, valores, sesion.token, null);
  if (errorImagen) {
    return { valores, errores: [errorImagen], intento: Date.now() };
  }

  const res = await apiPost("/posts", armarCuerpo(valores), sesion.token);

  if (res.status === 401) redirect("/login");
  // intento cambia en cada envío para que el formulario recargue sus valores
  if (!res.ok) return { valores, errores: erroresDe(res), intento: Date.now() };

  // redirect lanza una excepción interna: va siempre al final
  redirect("/panel?mensaje=creado");
}

// El id llega ya fijado desde la página con bind: (id, estadoPrevio, formData)
export async function actualizarPost(id, estadoPrevio, formData) {
  const sesion = await requerirRol("admin", "editor");

  if (!/^\d+$/.test(String(id))) redirect("/panel?mensaje=error");

  const valores = leerFormulario(formData);

  const errorImagen = await procesarImagen(formData, valores, sesion.token, id);
  if (errorImagen) {
    return { valores, errores: [errorImagen], intento: Date.now() };
  }

  const res = await apiPut(`/posts/${id}`, armarCuerpo(valores), sesion.token);

  if (res.status === 401) redirect("/login");
  if (!res.ok) return { valores, errores: erroresDe(res), intento: Date.now() };

  redirect("/panel?mensaje=actualizado");
}

export async function eliminarPost(formData) {
  const sesion = await requerirRol("admin", "editor");

  const id = String(formData.get("id") ?? "");
  if (!/^\d+$/.test(id)) redirect("/panel?mensaje=error");

  const res = await apiDelete(`/posts/${id}`, sesion.token);

  if (res.ok) redirect("/panel?mensaje=eliminado");
  if (res.status === 403) redirect("/panel?mensaje=sinpermiso");
  redirect("/panel?mensaje=error");
}