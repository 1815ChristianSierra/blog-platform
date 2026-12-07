"use server";

import { redirect } from "next/navigation";
import { apiDelete, apiPost, apiPostForm, apiPut } from "@/lib/api";
import { requerirRol } from "@/lib/session";

const TIPOS_IMAGEN = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_BYTES = 8 * 1000 * 1000; // 8 MB, igual que el backend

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
    quitarImagen: formData.get("quitarImagen") === "on",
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
  // Quitar la imagen: la API pone null y borra el archivo anterior
  if (v.quitarImagen) cuerpo.featuredImage = null;
  else if (v.featuredImage) cuerpo.featuredImage = v.featuredImage;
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

// Devuelve un mensaje si el archivo no sirve como imagen, o null si está bien
function errorDeImagen(archivo) {
  if (!TIPOS_IMAGEN.includes(archivo.type)) {
    return "La imagen debe ser JPG, PNG, WEBP o GIF.";
  }
  if (archivo.size > MAX_BYTES) return "La imagen supera el máximo de 8 MB.";
  return null;
}

// Sube la imagen a POST /media. Devuelve { ruta, id } o { error }.
async function subirImagen(archivo, token, postId) {
  const invalida = errorDeImagen(archivo);
  if (invalida) return { error: invalida };

  const datos = new FormData();
  if (postId) datos.append("postId", String(postId));
  datos.append("file", archivo);

  const res = await apiPostForm("/media", datos, token);
  if (!res.ok) return { error: erroresDe(res).join(" ") };

  const { filePath, id } = res.cuerpo?.data ?? {};
  return filePath
    ? { ruta: filePath, id }
    : { error: "La API no devolvió la ruta de la imagen." };
}

// Devuelve la imagen nueva del formulario (o null si no se eligió ninguna)
function imagenDelFormulario(formData) {
  const imagen = formData.get("imagen");
  return imagen instanceof File && imagen.size > 0 ? imagen : null;
}

// Borra una imagen recién subida cuando la operación posterior falló
// (así no queda un archivo huérfano). Si falla, no se hace nada más.
async function descartarImagen(subida, token) {
  if (subida?.id) await apiDelete(`/media/${subida.id}`, token);
}

// ── Acciones ─────────────────────────────────────────────────────────────────

// Se usa con useActionState: (estadoPrevio, formData)
export async function crearPost(estadoPrevio, formData) {
  const sesion = await requerirRol("admin", "editor");
  const valores = leerFormulario(formData);
  const imagen = imagenDelFormulario(formData);
  // Un post nuevo no tiene imagen previa
  valores.featuredImage = "";

  const falla = (errores) => ({ valores, errores, intento: Date.now() });

  // Se valida antes de crear el post para no crear algo que luego habría que deshacer
  const invalida = imagen && errorDeImagen(imagen);
  if (invalida) return falla([invalida]);

  const res = await apiPost("/posts", armarCuerpo(valores), sesion.token);

  if (res.status === 401) redirect("/login");
  // intento cambia en cada envío para que el formulario recargue sus valores
  if (!res.ok) return falla(erroresDe(res));

  if (imagen) {
    // La imagen se sube ya vinculada al post recién creado
    const id = res.cuerpo?.data?.id;
    const subida = await subirImagen(imagen, sesion.token, id);
    let errores = subida.error ? [subida.error] : null;

    if (!errores) {
      const conImagen = { ...valores, featuredImage: subida.ruta };
      const ok = await apiPut(`/posts/${id}`, armarCuerpo(conImagen), sesion.token);
      if (!ok.ok) {
        await descartarImagen(subida, sesion.token);
        errores = erroresDe(ok);
      }
    }

    if (errores) {
      // Se deshace la creación para no dejar un post a medias
      await apiDelete(`/posts/${id}`, sesion.token);
      return falla(errores);
    }
  }

  // redirect lanza una excepción interna: va siempre al final
  redirect("/panel?mensaje=creado");
}

// El id llega ya fijado desde la página con bind: (id, estadoPrevio, formData)
export async function actualizarPost(id, estadoPrevio, formData) {
  const sesion = await requerirRol("admin", "editor");

  if (!/^\d+$/.test(String(id))) redirect("/panel?mensaje=error");

  const valores = leerFormulario(formData);
  const imagen = imagenDelFormulario(formData);
  let subida = null;

  if (imagen) {
    subida = await subirImagen(imagen, sesion.token, id);
    if (subida.error) {
      return { valores, errores: [subida.error], intento: Date.now() };
    }
  }

  // Una imagen nueva anula "quitar"
  const enviar = subida
    ? { ...valores, featuredImage: subida.ruta, quitarImagen: false }
    : valores;
  const res = await apiPut(`/posts/${id}`, armarCuerpo(enviar), sesion.token);

  if (res.status === 401) redirect("/login");
  if (!res.ok) {
    // La imagen nueva no quedó en uso: se borra para no dejarla huérfana
    await descartarImagen(subida, sesion.token);
    return { valores, errores: erroresDe(res), intento: Date.now() };
  }

  // La API ya borró la imagen anterior si cambió o se quitó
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