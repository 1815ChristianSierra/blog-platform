"use server";

import { redirect } from "next/navigation";
import { apiDelete, apiPost, apiPut } from "@/lib/api";
import { getCatalogo } from "@/lib/catalogos";
import { requerirRol } from "@/lib/session";

// ── Helpers (no se exportan: un archivo "use server" solo exporta acciones) ──

// Lee el formulario y lo deja como un objeto simple
function leerFormulario(formData) {
  const texto = (nombre) => String(formData.get(nombre) ?? "").trim();
  return {
    name: texto("name"),
    slug: texto("slug"),
    description: texto("description"),
  };
}

// Arma el cuerpo que espera la API; el slug vacío se omite para que se genere
function armarCuerpo(valores, catalogo) {
  const cuerpo = { name: valores.name };
  if (valores.slug) cuerpo.slug = valores.slug;
  if (catalogo.conDescripcion) cuerpo.description = valores.description;
  return cuerpo;
}

// Convierte la respuesta de error de la API en una lista de mensajes
function erroresDe(res, catalogo) {
  if (res.status === 0) return ["No se pudo conectar con el servidor."];
  const errores = res.cuerpo?.errors;
  if (Array.isArray(errores) && errores.length > 0) return errores;
  return [res.cuerpo?.message ?? catalogo.errorGuardar];
}

// ── Acciones ─────────────────────────────────────────────────────────────────

// Se usa con useActionState: el tipo llega fijado con bind (tipo, estadoPrevio, formData)
export async function crearElemento(tipo, estadoPrevio, formData) {
  const sesion = await requerirRol("admin", "editor");

  const catalogo = getCatalogo(tipo);
  if (!catalogo) redirect("/panel");

  const valores = leerFormulario(formData);
  const res = await apiPost(catalogo.api, armarCuerpo(valores, catalogo), sesion.token);

  if (res.status === 401) redirect("/login");
  // intento cambia en cada envío para que el formulario recargue sus valores
  if (!res.ok) {
    return { valores, errores: erroresDe(res, catalogo), intento: Date.now() };
  }

  // redirect lanza una excepción interna: va siempre al final
  redirect(`/panel/${tipo}?mensaje=creado`);
}

// El tipo y el id llegan fijados con bind: (tipo, id, estadoPrevio, formData)
export async function actualizarElemento(tipo, id, estadoPrevio, formData) {
  const sesion = await requerirRol("admin", "editor");

  const catalogo = getCatalogo(tipo);
  if (!catalogo) redirect("/panel");
  if (!/^\d+$/.test(String(id))) redirect(`/panel/${tipo}?mensaje=error`);

  const valores = leerFormulario(formData);
  const res = await apiPut(
    `${catalogo.api}/${id}`,
    armarCuerpo(valores, catalogo),
    sesion.token
  );

  if (res.status === 401) redirect("/login");
  if (!res.ok) {
    return { valores, errores: erroresDe(res, catalogo), intento: Date.now() };
  }

  redirect(`/panel/${tipo}?mensaje=actualizado`);
}

// Llega de un formulario con los campos ocultos tipo e id
export async function eliminarElemento(formData) {
  const sesion = await requerirRol("admin", "editor");

  const tipo = String(formData.get("tipo") ?? "");
  const catalogo = getCatalogo(tipo);
  if (!catalogo) redirect("/panel");

  const id = String(formData.get("id") ?? "");
  if (!/^\d+$/.test(id)) redirect(`/panel/${tipo}?mensaje=error`);

  const res = await apiDelete(`${catalogo.api}/${id}`, sesion.token);

  if (res.status === 401) redirect("/login");
  if (res.ok) redirect(`/panel/${tipo}?mensaje=eliminado`);
  if (res.status === 403) redirect(`/panel/${tipo}?mensaje=sinpermiso`);
  redirect(`/panel/${tipo}?mensaje=error`);
}