// Dirección pública del backend: el navegador carga las imágenes directo de ahí
const API_PUBLICA = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

// Devuelve la URL completa de la imagen o null si no hay una imagen válida.
// Los datos de ejemplo traen rutas como "blog/14.jpg" que no existen: se ignoran.
export function urlImagen(ruta) {
  if (!ruta || typeof ruta !== "string") return null;
  if (/^https?:\/\//i.test(ruta)) return ruta;
  if (ruta.startsWith("/uploads/")) return `${API_PUBLICA}${ruta}`;
  return null;
}