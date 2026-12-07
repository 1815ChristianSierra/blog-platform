import Link from "next/link";
import { redirect } from "next/navigation";
import { apiGet, primerArreglo, primerObjeto } from "@/lib/api";
import { formatearFecha } from "@/lib/format";
import { requerirRol } from "@/lib/session";
import { eliminarPost } from "./actions";
import BotonEliminar from "./BotonEliminar";
import Paginacion from "@/components/Paginacion";

export const metadata = { title: "Panel | Blog Platform" };
export const dynamic = "force-dynamic";
const POR_PAGINA = 20;

const ESTADOS = {
  draft: "Borrador",
  published: "Publicado",
  archived: "Archivado",
};

const MENSAJES = {
  creado: { ok: true, texto: "Artículo creado correctamente." },
  actualizado: { ok: true, texto: "Artículo actualizado correctamente." },
  eliminado: { ok: true, texto: "Artículo eliminado correctamente." },
  sinpermiso: { ok: false, texto: "No tienes permiso para eliminar ese artículo." },
  error: { ok: false, texto: "No se pudo completar la operación." },
};

export default async function PanelPage({ searchParams }) {
  const sesion = await requerirRol("admin", "editor");
  const sp = await searchParams;
  const aviso = typeof sp.mensaje === "string" ? MENSAJES[sp.mensaje] : null;

  // ?page=N; cualquier valor que no sea un entero positivo equivale a la página 1
  const pagina = Math.max(1, Number.parseInt(sp.page, 10) || 1);

  const res = await apiGet(
    `/posts/manage?page=${pagina}&limit=${POR_PAGINA}`,
    sesion.token
  );

  // La sesión se cerró en el backend (por inactividad o reinicio)
  if (res.status === 401) redirect("/login");

  const error = !res.ok && res.status !== 404;
  const posts = res.ok ? primerArreglo(res.cuerpo?.data) : [];
  const totalPaginas = primerObjeto(res.cuerpo?.data)?.totalPages ?? null;

  // Una página que ya no existe (por ejemplo ?page=99) vuelve al inicio
  if (res.ok && posts.length === 0 && pagina > 1) redirect("/panel");

  return (
    <main className="mx-auto max-w-5xl p-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Panel</h1>
          <p className="mt-2 opacity-70">
            {sesion.rol === "admin"
              ? "Administras todos los artículos."
              : "Administras tus artículos."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/panel/categorias" className="text-sm underline">
            Categorías
          </Link>
          <Link href="/panel/etiquetas" className="text-sm underline">
            Etiquetas
          </Link>
          {/* Los usuarios solo los administra un admin */}
          {sesion.rol === "admin" && (
            <Link href="/panel/usuarios" className="text-sm underline">
              Usuarios
            </Link>
          )}
          <Link
            href="/panel/nuevo"
            className="rounded-lg bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black"
          >
            Nuevo artículo
          </Link>
        </div>
      </header>

      {aviso && (
        <p
          role="status"
          className={`mb-6 text-sm ${
            aviso.ok
              ? "text-green-700 dark:text-green-400"
              : "text-red-700 dark:text-red-400"
          }`}
        >
          {aviso.texto}
        </p>
      )}

      {error ? (
        <p className="text-red-700 dark:text-red-400">
          No se pudieron cargar los artículos. Intenta de nuevo en unos minutos.
        </p>
      ) : posts.length === 0 ? (
        <p className="opacity-70">Todavía no hay artículos.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/20 dark:border-white/20">
                <th className="py-2 pr-4 font-semibold">Título</th>
                <th className="py-2 pr-4 font-semibold">Autor</th>
                <th className="py-2 pr-4 font-semibold">Estado</th>
                <th className="py-2 pr-4 font-semibold">Fecha</th>
                <th className="py-2 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-black/10 dark:border-white/10"
                >
                  <td className="py-3 pr-4">
                    {/* Solo los publicados tienen página pública */}
                    {post.status === "published" ? (
                      <Link href={`/posts/${post.slug}`} className="hover:underline">
                        {post.title}
                      </Link>
                    ) : (
                      post.title
                    )}
                  </td>
                  <td className="py-3 pr-4 opacity-70">{post.author?.name ?? "—"}</td>
                  <td className="py-3 pr-4">{ESTADOS[post.status] ?? post.status}</td>
                  <td className="py-3 pr-4 opacity-70">
                    {formatearFecha(post.publishedAt ?? post.createdAt)}
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-4">
                      <Link href={`/panel/${post.id}/editar`} className="underline">
                        Editar
                      </Link>
                      <form action={eliminarPost}>
                        <input type="hidden" name="id" value={post.id} />
                        <BotonEliminar titulo={post.title} />
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!error && (
        <Paginacion
          pagina={pagina}
          hasNext={totalPaginas ? pagina < totalPaginas : false}
          totalPaginas={totalPaginas}
          base="/panel"
        />
      )}
    </main>
  );
}