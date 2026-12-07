"use client";

import { useActionState } from "react";

// Formulario para escribir un comentario en un artículo
export default function ComentarioForm({ accion }) {
  const [estado, ejecutar, pendiente] = useActionState(accion, null);

  return (
    // key: al fallar, el formulario se recrea y conserva lo que se escribió
    <form
      key={estado?.intento ?? "inicial"}
      action={ejecutar}
      className="flex flex-col gap-3"
    >
      <label className="flex flex-col gap-1 text-sm">
        Escribe un comentario
        <textarea
          name="content"
          required
          rows={3}
          maxLength={1000}
          defaultValue={estado?.valores?.content ?? ""}
          className="w-full rounded-lg border border-black/20 bg-transparent px-3 py-2 dark:border-white/20"
        />
      </label>

      {estado?.errores?.length > 0 && (
        <ul
          role="alert"
          className="list-disc pl-5 text-sm text-red-700 dark:text-red-400"
        >
          {estado.errores.map((mensaje) => (
            <li key={mensaje}>{mensaje}</li>
          ))}
        </ul>
      )}

      <div>
        <button
          type="submit"
          disabled={pendiente}
          className="rounded-lg bg-black px-4 py-2 text-sm text-white disabled:opacity-50 dark:bg-white dark:text-black"
        >
          {pendiente ? "Publicando..." : "Publicar comentario"}
        </button>
      </div>
    </form>
  );
}