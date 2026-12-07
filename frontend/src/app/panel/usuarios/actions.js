"use server";

import { redirect } from "next/navigation";
import { apiDelete, apiPost, apiPut } from "@/lib/api";
import { requerirRol } from "@/lib/session";

// ── Helpers (no se exportan: un archivo "use server" solo exporta acciones) ──

// Lee el formulario. La contraseña va aparte y no se recorta: los espacios cuentan.
function leerFormulario(formData) {
  const texto = (nombre) => String(formData.get(nombre) ?? "").trim();
  return {
    valores: {
      name: texto("name"),
      email: texto("email"),
      role: texto("role"),
      descripcion: texto("descripcion"),
      urlfacebook: texto("urlfacebook"),
      urlinstagram: texto("urlinstagram"),
      urlyoutube: texto("urlyoutube"),
    },
    password: String(formData.get("password") ?? ""),
  };
}

// Convierte la respuesta de error de la API en una lista de mensajes
function erroresDe(res) {
  if (res.status === 0) return ["No se pudo conectar con el servidor."];
  const errores = res.cuerpo?.errors;
  if (Array.isArray(errores) && errores.length > 0) return errores;
  return [res.cuerpo?.message ?? "No se pudo guardar el usuario."];
}

// ── Acciones ─────────────────────────────────────────────────────────────────

// Se usa con useActionState: recibe (estadoPrevio, formData)
export async function crearUsuario(estadoPrevio, formData) {
  const sesion = await requerirRol("admin");

  const { valores, password } = leerFormulario(formData);
  const res = await apiPost("/users", { ...valores, password }, sesion.token);

  if (res.status === 401) redirect("/login");
  // La contraseña nunca se devuelve al formulario; intento cambia en cada envío
  if (!res.ok) return { valores, errores: erroresDe(res), intento: Date.now() };

  // redirect lanza una excepción interna: va siempre al final
  redirect("/panel/usuarios?mensaje=creado");
}

// El id llega fijado con bind: (id, estadoPrevio, formData)
export async function actualizarUsuario(id, estadoPrevio, formData) {
  const sesion = await requerirRol("admin");

  if (!/^\d+$/.test(String(id))) redirect("/panel/usuarios?mensaje=error");

  const { valores, password } = leerFormulario(formData);
  // Sin contraseña nueva no se envía: la API conserva la actual
  const cuerpo = password ? { ...valores, password } : valores;
  const res = await apiPut(`/users/${id}`, cuerpo, sesion.token);

  if (res.status === 401) redirect("/login");
  if (!res.ok) return { valores, errores: erroresDe(res), intento: Date.now() };

  redirect("/panel/usuarios?mensaje=actualizado");
}

// Llega de un formulario con el campo oculto id
export async function eliminarUsuario(formData) {
  const sesion = await requerirRol("admin");

  const id = String(formData.get("id") ?? "");
  if (!/^\d+$/.test(id)) redirect("/panel/usuarios?mensaje=error");

  const res = await apiDelete(`/users/${id}`, sesion.token);

  if (res.status === 401) redirect("/login");
  if (res.ok) redirect("/panel/usuarios?mensaje=eliminado");
  // 409: el usuario tiene artículos y la API no deja eliminarlo
  if (res.status === 409) redirect("/panel/usuarios?mensaje=conposts");
  redirect("/panel/usuarios?mensaje=error");
}