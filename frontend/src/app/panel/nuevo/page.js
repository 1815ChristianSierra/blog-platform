import PostForm from "@/components/PostForm";
import { getCategories } from "@/lib/categories";
import { requerirRol } from "@/lib/session";
import { getTags } from "@/lib/tags";
import { crearPost } from "../actions";

export const metadata = { title: "Nuevo artículo | Blog Platform" };
export const dynamic = "force-dynamic";

const VACIO = {
  title: "",
  slug: "",
  summary: "",
  content: "",
  status: "draft",
  publishedAt: "",
  featuredImage: "",
  categoryIds: [],
  tagIds: [],
};

export default async function NuevoPostPage() {
  await requerirRol("admin", "editor");
  const [categorias, etiquetas] = await Promise.all([getCategories(), getTags()]);

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-8 text-3xl font-bold">Nuevo artículo</h1>
      <PostForm
        accion={crearPost}
        categorias={categorias}
        etiquetas={etiquetas}
        inicial={VACIO}
        textoBoton="Crear artículo"
      />
    </main>
  );
}