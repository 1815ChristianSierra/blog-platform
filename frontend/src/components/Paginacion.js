import Link from "next/link";
import { construirUrl } from "@/lib/url";

export default function Paginacion({ pagina, hasNext, filtros }) {
  if (pagina === 1 && !hasNext) return null;

  // La página 1 no lleva ?page= en la URL
  const enlace = (n) => construirUrl("/", { ...filtros, page: n > 1 ? n : undefined });

  return (
    <nav className="mt-10 flex items-center justify-between" aria-label="Paginación">
      {pagina > 1 ? (
        <Link href={enlace(pagina - 1)} className="hover:underline">
          ← Anterior
        </Link>
      ) : (
        <span />
      )}

      <span className="text-sm opacity-60">Página {pagina}</span>

      {hasNext ? (
        <Link href={enlace(pagina + 1)} className="hover:underline">
          Siguiente →
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}