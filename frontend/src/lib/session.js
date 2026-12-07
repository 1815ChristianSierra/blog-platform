import { cache } from "react";
import { cookies } from "next/headers";
import { apiGet } from "./api";
import { redirect } from "next/navigation";

// Nombre de la cookie donde se guarda el JWT
export const COOKIE_TOKEN = "token";

// Opciones de la cookie: 8 horas, igual que la vigencia del JWT
export const opcionesCookie = {
  httpOnly: true, // JavaScript del navegador no puede leerla
  sameSite: "lax",
  path: "/",
  maxAge: 60 * 60 * 8,
  // Poner COOKIE_SECURE=true cuando el sitio se sirva por HTTPS
  secure: process.env.COOKIE_SECURE === "true",
};

// Devuelve { token, id, name, email, rol } o null si no hay sesión válida.
// cache() evita repetir la consulta a la API dentro de una misma visita.
export const getSession = cache(async () => {
  const store = await cookies();
  const token = store.get(COOKIE_TOKEN)?.value;
  if (!token) return null;

  const res = await apiGet("/users/me", token);
  if (!res.ok) return null;

  const usuario = res.cuerpo?.data;
  if (!usuario) return null;

  return {
    token,
    id: usuario.id,
    name: usuario.name,
    email: usuario.email,
    rol: usuario.role,
  };
});

// Para páginas y acciones restringidas: sin sesión va al login,
// con un rol no permitido vuelve a la portada.
export async function requerirRol(...roles) {
  const sesion = await getSession();
  if (!sesion) redirect("/login");
  if (!roles.includes(sesion.rol)) redirect("/");
  return sesion;
}