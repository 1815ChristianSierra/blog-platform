// URL del backend. Se lee en el servidor de Next, nunca llega al navegador.
const API_URL = process.env.API_URL ?? "http://localhost:3001";

// Petición a la API. Nunca lanza error: devuelve { ok, status, cuerpo }
async function pedir(ruta, opciones = {}, token) {
  const headers = {};
  if (typeof opciones.body === "string") headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(`${API_URL}${ruta}`, {
      ...opciones,
      headers,
      cache: "no-store",
    });
    const cuerpo = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, cuerpo };
  } catch {
    return { ok: false, status: 0, cuerpo: null };
  }
}

export function apiGet(ruta, token) {
  return pedir(ruta, { method: "GET" }, token);
}

export function apiPost(ruta, cuerpo = {}, token) {
  return pedir(ruta, { method: "POST", body: JSON.stringify(cuerpo) }, token);
}

export function apiDelete(ruta, token) {
  return pedir(ruta, { method: "DELETE" }, token);
}

export function apiPut(ruta, cuerpo = {}, token) {
  return pedir(ruta, { method: "PUT", body: JSON.stringify(cuerpo) }, token);
}

// Envío de archivos (multipart/form-data): el Content-Type lo define fetch
export function apiPostForm(ruta, formData, token) {
  return pedir(ruta, { method: "POST", body: formData }, token);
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