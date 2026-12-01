import Link from "next/link";
import { formatearFecha } from "@/lib/format";
import { urlImagen } from "@/lib/imagen";

export default function PostCard({ post }) {
  const fecha = formatearFecha(post.publishedAt);
  const imagen = urlImagen(post.featuredImage);

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-black/15 transition hover:border-black/40 dark:border-white/20 dark:hover:border-white/50">
      {imagen && (
        <Link href={`/posts/${post.slug}`} tabIndex={-1} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imagen}
            alt=""
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        {post.categories?.length > 0 && (
          <div className="flex flex-wrap gap-2">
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

        <h2 className="text-xl font-semibold">
          <Link href={`/posts/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </h2>

        {post.summary && (
          <p className="line-clamp-3 opacity-80">{post.summary}</p>
        )}

        <p className="mt-auto text-sm opacity-60">
          {post.author?.name}
          {post.author?.name && fecha ? " · " : ""}
          {fecha}
        </p>
      </div>
    </article>
  );
}