import { apiGet, primerArreglo } from "./api";

// Lista de categorías (vacía si no hay o si la API falla)
export async function getCategories() {
  const res = await apiGet("/categories");
  if (!res.ok) return [];
  return primerArreglo(res.cuerpo?.data);
}