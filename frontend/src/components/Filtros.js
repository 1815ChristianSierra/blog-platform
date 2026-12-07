import Link from "next/link";
import { construirUrl } from "@/lib/url";

const chip = (activo) =>
  `rounded-full border px-3 py-1 text-sm transition ${
    activo
      ? "border-transparent bg-black text-white dark:bg-white dark:text-black"
      : "border-black/20 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
  }`;

export default function Filtros({ categorias, categoriaActiva, tag, search }) {
  return (
    <div className="mb-8 flex flex-col gap-4">
      {/* Formulario GET normal: no necesita JavaScript en el navegador */}
      <form action="/" className="flex gap-2">
        <input
          type="search"
          name="search"
          defaultValue={search}
          placeholder="Buscar artículos..."
          className="w-full rounded-lg border border-black/20 bg-transparent px-3 py-2 dark:border-white/20"
        />
        {categoriaActiva && (
          <input type="hidden" name="category" value={categoriaActiva} />
        )}
        {tag && <input type="hidden" name="tag" value={tag} />}
        <button
          type="submit"
          className="rounded-lg border border-black/20 px-4 py-2 hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
        >
          Buscar
        </button>
      </form>

      <nav className="flex flex-wrap gap-2" aria-label="Categorías">
        <Link href={construirUrl("/", { search, tag })} className={chip(!categoriaActiva)}>
          Todas
        </Link>
        {categorias.map((categoria) => (
          <Link
            key={categoria.id}
            href={construirUrl("/", { category: categoria.slug, search, tag })}
            className={chip(categoriaActiva === categoria.slug)}
          >
            {categoria.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}