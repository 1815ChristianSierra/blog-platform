// Convierte el id de la URL en número. Devuelve null si no es un entero positivo válido.
export function parseId(value) {
  if (!/^\d+$/.test(String(value))) return null;

  const id = Number(value);
  if (id < 1 || id > 2147483647) return null;

  return id;
}