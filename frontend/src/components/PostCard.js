import Link from "next/link";
import { formatearFecha } from "@/lib/format";

export default function PostCard({ post }) {
  const fecha = formatearFecha(post.publishedAt);

  return (
    <article className="flex flex-col gap-3 rounded-lg border border-black/15 p-5 transition hover:border-black/40 dark:border-white/20 dark:hover:border-white/50">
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
    </article>
  );
}