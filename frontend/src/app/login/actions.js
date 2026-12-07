"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiPost } from "@/lib/api";
import { COOKIE_TOKEN, opcionesCookie } from "@/lib/session";

// Se usa con useActionState: recibe el estado anterior y los datos del formulario
export async function iniciarSesion(estadoPrevio, formData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const res = await apiPost("/auth/login", { email, password });

  if (!res.ok) {
    if (res.status === 0) {
      return { email, error: "No se pudo conectar con el servidor." };
    }
    // Se muestra el mensaje de la API (credenciales, sesión abierta, datos inválidos)
    const errores = res.cuerpo?.errors;
    const mensaje =
      (Array.isArray(errores) && errores.length > 0 && errores.join(" ")) ||
      res.cuerpo?.message ||
      "No se pudo iniciar sesión.";
    return { email, error: mensaje };
  }

  const store = await cookies();
  store.set(COOKIE_TOKEN, res.cuerpo.data.token, opcionesCookie);

  // redirect lanza una excepción interna: debe ir fuera de try/catch
  redirect("/");
}

export async function cerrarSesion() {
  const store = await cookies();
  const token = store.get(COOKIE_TOKEN)?.value;

  // Se libera la sesión en el backend; si falla, igual se borra la cookie
  if (token) await apiPost("/auth/logout", {}, token);

  store.delete(COOKIE_TOKEN);
  redirect("/");
}