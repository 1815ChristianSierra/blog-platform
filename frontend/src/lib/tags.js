import { apiGet, primerArreglo } from "./api";

// Lista de etiquetas (vacía si no hay o si la API falla)
export async function getTags() {
  const res = await apiGet("/tags");
  if (!res.ok) return [];
  return primerArreglo(res.cuerpo?.data);
}