import BotonEliminar from "@/app/panel/BotonEliminar";
import { puedeEliminarComentario } from "@/lib/comentarios";
import { formatearFecha } from "@/lib/format";

// Lista de comentarios de un artículo.
// sesion: la del visitante (o null); eliminar: acción del servidor que recibe id y slug.
export default function ListaComentarios({ comentarios, sesion, autorPostId, slug, eliminar }) {
  if (comentarios.length === 0) {
    return <p className="opacity-70">Todavía no hay comentarios. ¡Sé el primero en comentar!</p>;
  }

  return (
    <ul className="flex flex-col gap-6">
      {comentarios.map((comentario) => {
        const autor = comentario.author?.name ?? "Usuario eliminado";
        return (
          <li
            key={comentario.id}
            className="border-b border-black/10 pb-6 dark:border-white/10"
          >
            <p className="text-sm">
              <span className="font-semibold">{autor}</span>
              <span className="opacity-60"> · {formatearFecha(comentario.createdAt)}</span>
            </p>

            {/* Se muestra como texto: nunca se interpreta como HTML */}
            <p className="mt-2 whitespace-pre-line break-words">{comentario.content}</p>

            {puedeEliminarComentario(sesion, comentario, autorPostId) && (
              <form action={eliminar} className="mt-2">
                <input type="hidden" name="id" value={comentario.id} />
                <input type="hidden" name="slug" value={slug} />
                <BotonEliminar
                  titulo={autor}
                  pregunta="¿Eliminar este comentario?"
                  detalle={`Se eliminará el comentario de "${autor}".`}
                />
              </form>
            )}
          </li>
        );
      })}
    </ul>
  );
}