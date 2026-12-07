import Link from "next/link";
import { construirUrl } from "@/lib/url";

// base: ruta donde se muestra la lista ("/" en la portada, "/panel" en el panel)
// totalPaginas es opcional: si se conoce, se muestra "Página 2 de 5"
export default function Paginacion({ pagina, hasNext, filtros, base = "/", totalPaginas }) {
  if (pagina === 1 && !hasNext) return null;

  // La página 1 no lleva ?page= en la URL
  const enlace = (n) => construirUrl(base, { ...filtros, page: n > 1 ? n : undefined });

  return (
    <nav className="mt-10 flex items-center justify-between" aria-label="Paginación">
      {pagina > 1 ? (
        <Link href={enlace(pagina - 1)} className="hover:underline">
          ← Anterior
        </Link>
      ) : (
        <span />
      )}

      <span className="text-sm opacity-60">
        Página {pagina}
        {totalPaginas ? ` de ${totalPaginas}` : ""}
      </span>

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