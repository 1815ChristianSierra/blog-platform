// Busca el primer arreglo dentro de la respuesta, sin importar su forma
export function primerArreglo(valor) {
  if (Array.isArray(valor)) return valor;
  if (valor && typeof valor === "object") {
    for (const hijo of Object.values(valor)) {
      const encontrado = primerArreglo(hijo);
      if (encontrado.length > 0) return encontrado;
    }
  }
  return [];
}