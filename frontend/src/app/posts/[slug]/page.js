import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/posts";
import { formatearFecha } from "@/lib/format";
import { construirUrl } from "@/lib/url";
import { urlImagen } from "@/lib/imagen";
import Comentarios from "./Comentarios";

export const dynamic = "force-dynamic";

// Título de la pestaña del navegador
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { post } = await getPostBySlug(slug);
  return { title: post ? `${post.title} | Blog Platform` : "Artículo no encontrado" };
}

export default async function PostPage({ params, searchParams }) {
  const { slug } = await params;
  const { post, error } = await getPostBySlug(slug);

  if (error) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <p className="text-red-700 dark:text-red-400">
          No se pudo cargar el artículo. Intenta de nuevo en unos minutos.
        </p>
      </main>
    );
  }

  if (!post) notFound();

  const fecha = formatearFecha(post.publishedAt);
  const imagen = urlImagen(post.featuredImage);

  return (
    <main className="mx-auto max-w-2xl p-8">
      <Link href="/" className="text-sm opacity-70 hover:underline">
        ← Volver a la portada
      </Link>

      <article className="mt-6">
        <h1 className="text-4xl font-bold leading-tight">{post.title}</h1>

        <p className="mt-3 text-sm opacity-60">
          {post.author?.name}
          {post.author?.name && fecha ? " · " : ""}
          {fecha}
        </p>

        {post.categories?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.categories.map((categoria) => (
              <span
                key={categoria.id}
                className="rounded-full bg-black/5 px-2 py-0.5 text-xs dark:bg-white/10"
              >
                {categoria.name}
              </span>
            ))}
          </div>
        )}

        {imagen && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imagen}
            alt={post.title}
            className="mt-8 w-full rounded-lg"
          />
        )}

        {/* whitespace-pre-line respeta los saltos de línea; el contenido se muestra como texto, nunca como HTML */}
        <div className="mt-8 whitespace-pre-line leading-relaxed">
          {post.content}
        </div>

        {post.tags?.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            {post.tags.map((etiqueta) => (
              <Link
                key={etiqueta.id}
                href={construirUrl("/", { tag: etiqueta.slug })}
                className="opacity-60 hover:underline hover:opacity-100"
              >
                #{etiqueta.name}
              </Link>
            ))}
          </div>
        )}
      </article>

      <Comentarios post={post} searchParams={searchParams} />
    </main>
  );
}