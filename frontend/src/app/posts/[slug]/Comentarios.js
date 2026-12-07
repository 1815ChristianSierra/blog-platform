import Link from "next/link";
import ListaComentarios from "@/components/ListaComentarios";
import ComentarioForm from "@/components/ComentarioForm";
import Paginacion from "@/components/Paginacion";
import { MENSAJES_COMENTARIOS, getComentarios } from "@/lib/comentarios";
import { getSession } from "@/lib/session";
import { comentar, eliminarComentario } from "./actions";

// Sección de comentarios de un artículo: lista, formulario y paginación
export default async function Comentarios({ post, searchParams }) {
  const sp = await searchParams;

  // ?page=N; cualquier valor que no sea un entero positivo equivale a la página 1
  const pagina = Math.max(1, Number.parseInt(sp.page, 10) || 1);

  const clave = typeof sp.mensaje === "string" ? sp.mensaje : "";
  const aviso = Object.hasOwn(MENSAJES_COMENTARIOS, clave) ? MENSAJES_COMENTARIOS[clave] : null;

  const [sesion, { comentarios, total, totalPaginas, error }] = await Promise.all([
    getSession(),
    getComentarios(post.id, { page: pagina }),
  ]);

  return (
    <section id="comentarios" className="mt-12 border-t border-black/10 pt-8 dark:border-white/10">
      <h2 className="text-2xl font-bold">Comentarios{error ? "" : ` (${total})`}</h2>

      {aviso && (
        <p
          role="status"
          className={`mt-4 text-sm ${
            aviso.ok
              ? "text-green-700 dark:text-green-400"
              : "text-red-700 dark:text-red-400"
          }`}
        >
          {aviso.texto}
        </p>
      )}

      <div className="mt-6">
        {sesion ? (
          <ComentarioForm accion={comentar.bind(null, post.slug, post.id)} />
        ) : (
          <p className="text-sm opacity-80">
            Para comentar,{" "}
            <Link href="/login" className="underline">
              inicia sesión
            </Link>{" "}
            o{" "}
            <Link href="/registro" className="underline">
              regístrate
            </Link>
            .
          </p>
        )}
      </div>

      <div className="mt-10">
        {error ? (
          <p className="text-red-700 dark:text-red-400">
            No se pudieron cargar los comentarios. Intenta de nuevo en unos minutos.
          </p>
        ) : (
          <ListaComentarios
            comentarios={comentarios}
            sesion={sesion}
            autorPostId={post.author?.id}
            slug={post.slug}
            eliminar={eliminarComentario}
          />
        )}
      </div>

      {!error && (
        <Paginacion
          pagina={pagina}
          hasNext={pagina < totalPaginas}
          totalPaginas={totalPaginas}
          base={`/posts/${post.slug}`}
        />
      )}
    </section>
  );
}