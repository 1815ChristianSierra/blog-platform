// URL del backend. Se lee en el servidor de Next, nunca llega al navegador.
const API_URL = process.env.API_URL ?? "http://localhost:3001";

// GET a la API. Nunca lanza error: devuelve { ok, status, cuerpo }
export async function apiGet(ruta) {
  try {
    const res = await fetch(`${API_URL}${ruta}`, { cache: "no-store" });
    const cuerpo = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, cuerpo };
  } catch {
    return { ok: false, status: 0, cuerpo: null };
  }
}