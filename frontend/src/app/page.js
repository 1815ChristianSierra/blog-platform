import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/posts";

// Se consulta la API en cada visita, no al compilar
export const dynamic = "force-dynamic";

export default async function Home() {
  const { posts, error } = await getPosts({ limit: 9 });

  return (
    <main className="mx-auto max-w-5xl p-8">
      <header className="mb-10">
        <h1 className="text-4xl font-bold">Blog Platform</h1>
        <p className="mt-2 opacity-70">Artículos sobre desarrollo y tecnología.</p>
      </header>

      {error ? (
        <p className="text-red-700 dark:text-red-400">
          No se pudieron cargar los artículos. Intenta de nuevo en unos minutos.
        </p>
      ) : posts.length === 0 ? (
        <p className="opacity-70">Todavía no hay artículos publicados.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}