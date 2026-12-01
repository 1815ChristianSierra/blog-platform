import Link from "next/link";
import Filtros from "@/components/Filtros";
import Paginacion from "@/components/Paginacion";
import PostCard from "@/components/PostCard";
import { getCategories } from "@/lib/categories";
import { getPosts } from "@/lib/posts";

// Se consulta la API en cada visita, no al compilar
export const dynamic = "force-dynamic";

const LIMITE = 9;

// Un parámetro de la URL solo se acepta si es texto
const texto = (valor) => (typeof valor === "string" ? valor.trim() : "");

export default async function Home({ searchParams }) {
  const sp = await searchParams;

  // Se sanean los parámetros antes de enviarlos a la API
  const pagina = Math.max(1, Number.parseInt(sp.page, 10) || 1);
  const category = texto(sp.category);
  const tag = texto(sp.tag);
  const search = texto(sp.search);
  const hayFiltros = Boolean(category || tag || search);

  const [{ posts, hasNext, error }, categorias] = await Promise.all([
    getPosts({ page: pagina, limit: LIMITE, category, tag, search }),
    getCategories(),
  ]);

  return (
    <main className="mx-auto max-w-5xl p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold">Blog Platform</h1>
        <p className="mt-2 opacity-70">Artículos sobre desarrollo y tecnología.</p>
      </header>

      <Filtros
        categorias={categorias}
        categoriaActiva={category}
        tag={tag}
        search={search}
      />

      {tag && (
        <p className="mb-6 text-sm">
          Etiqueta: <strong>#{tag}</strong>{" "}
          <Link
            href={`/${category || search ? `?${new URLSearchParams({ ...(category && { category }), ...(search && { search }) })}` : ""}`}
            className="underline opacity-70"
          >
            quitar
          </Link>
        </p>
      )}

      {error ? (
        <p className="text-red-700 dark:text-red-400">
          No se pudieron cargar los artículos. Intenta de nuevo en unos minutos.
        </p>
      ) : posts.length === 0 ? (
        <div className="opacity-80">
          <p>
            {hayFiltros
              ? "No se encontraron artículos con esos filtros."
              : "Todavía no hay artículos publicados."}
          </p>
          {hayFiltros && (
            <Link href="/" className="mt-2 inline-block underline">
              Limpiar filtros
            </Link>
          )}
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          <Paginacion
            pagina={pagina}
            hasNext={hasNext}
            filtros={{ category, tag, search }}
          />
        </>
      )}
    </main>
  );
}