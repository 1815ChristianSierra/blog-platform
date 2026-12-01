"use server";

import { redirect } from "next/navigation";
import { apiDelete } from "@/lib/api";
import { requerirRol } from "@/lib/session";

export async function eliminarPost(formData) {
  const sesion = await requerirRol("admin", "editor");

  const id = String(formData.get("id") ?? "");
  if (!/^\d+$/.test(id)) redirect("/panel?mensaje=error");

  const res = await apiDelete(`/posts/${id}`, sesion.token);

  // redirect lanza una excepción interna: se llama siempre al final de cada rama
  if (res.ok) redirect("/panel?mensaje=eliminado");
  if (res.status === 403) redirect("/panel?mensaje=sinpermiso");
  redirect("/panel?mensaje=error");
}