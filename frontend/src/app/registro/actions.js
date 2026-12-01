"use server";

import { redirect } from "next/navigation";
import { apiPost } from "@/lib/api";

// Se usa con useActionState: recibe el estado anterior y los datos del formulario
export async function registrarUsuario(estadoPrevio, formData) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmar = String(formData.get("confirmar") ?? "");

  // Se devuelven name y email para no borrarlos del formulario si hay un error
  if (password !== confirmar) {
    return { name, email, errores: ["Las contraseñas no coinciden."] };
  }

  // El rol no se envía: lo asigna siempre el servidor
  const res = await apiPost("/auth/register", { name, email, password });

  if (!res.ok) {
    if (res.status === 0) {
      return { name, email, errores: ["No se pudo conectar con el servidor."] };
    }
    const errores = res.cuerpo?.errors;
    const lista =
      Array.isArray(errores) && errores.length > 0
        ? errores
        : [res.cuerpo?.message ?? "No se pudo completar el registro."];
    return { name, email, errores: lista };
  }

  // redirect lanza una excepción interna: debe ir fuera de try/catch
  redirect("/login?registrado=1");
}