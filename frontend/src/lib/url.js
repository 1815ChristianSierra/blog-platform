// construirUrl("/", { category: "nodejs", page: 2 }) -> "/?category=nodejs&page=2"
// Los valores vacíos se omiten.
export function construirUrl(base, params = {}) {
  const query = new URLSearchParams();
  for (const [clave, valor] of Object.entries(params)) {
    if (valor) query.set(clave, String(valor));
  }
  const texto = query.toString();
  return texto ? `${base}?${texto}` : base;
}