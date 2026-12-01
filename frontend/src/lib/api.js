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

// Devuelve el primer arreglo que haya dentro de data, sin importar cómo se llame
// (data puede ser el arreglo directo o un objeto con la lista y la paginación)
export function primerArreglo(data) {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    return Object.values(data).find(Array.isArray) ?? [];
  }
  return [];
}

// Devuelve el primer objeto que haya dentro de data (la paginación), si existe
export function primerObjeto(data) {
  if (data && typeof data === "object" && !Array.isArray(data)) {
    return (
      Object.values(data).find(
        (valor) => valor && typeof valor === "object" && !Array.isArray(valor)
      ) ?? null
    );
  }
  return null;
}