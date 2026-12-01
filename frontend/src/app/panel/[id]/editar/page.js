import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import PostForm from "@/components/PostForm";
import { apiGet } from "@/lib/api";
import { getCategories } from "@/lib/categories";
import { requerirRol } from "@/lib/session";
import { getTags } from "@/lib/tags";
import { actualizarPost } from "../../actions";

export const metadata = { title: "Editar artículo | Blog Platform" };
export const dynamic = "force-dynamic";

// De una lista de objetos { id, ... } saca solo los ids
const idsDe = (lista) =>
  Array.isArray(lista) ? lista.map((item) => item.id) : [];

export default async function EditarPostPage({ params }) {
  const sesion = await requerirRol("admin", "editor");
  const { id } = await params;

  if (!/^\d+$/.test(id)) notFound();

  const [res, categorias, etiquetas] = await Promise.all([
    apiGet(`/posts/${id}`, sesion.token),
    getCategories(),
    getTags(),
  ]);

  if (res.status === 401) redirect("/login");
  if (res.status === 404) notFound();

  if (res.status === 403) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <p className="text-red-700 dark:text-red-400">
          No tienes permiso para editar este artículo.
        </p>
        <Link href="/panel" className="mt-4 inline-block underline">
          Volver al panel
        </Link>
      </main>
    );
  }
  const post = res.cuerpo?.data;

  if (!res.ok || !post) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <p className="text-red-700 dark:text-red-400">
          No se pudo cargar el artículo. Intenta de nuevo en unos minutos.
        </p>
        <Link href="/panel" className="mt-4 inline-block underline">
          Volver al panel
        </Link>
      </main>
    );
  }

  const inicial = {
    title: post.title ?? "",
    slug: post.slug ?? "",
    summary: post.summary ?? "",
    content: post.content ?? "",
    status: post.status ?? "draft",
    publishedAt: post.publishedAt ?? "",
    featuredImage: post.featuredImage ?? "",
    categoryIds: post.categoryIds ?? idsDe(post.categories),
    tagIds: post.tagIds ?? idsDe(post.tags),
  };

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-8 text-3xl font-bold">Editar artículo</h1>
      <PostForm
        // bind fija el id: la acción recibe (id, estadoPrevio, formData)
        accion={actualizarPost.bind(null, id)}
        categorias={categorias}
        etiquetas={etiquetas}
        inicial={inicial}
        textoBoton="Guardar cambios"
      />
    </main>
  );
}
