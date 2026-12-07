"use client";

import { useRef } from "react";

// Botón "Eliminar" con un diálogo de confirmación propio.
// Debe ir dentro del <form>: el botón de confirmar envía ese formulario.
export default function BotonEliminar({ titulo }) {
  const dialogo = useRef(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogo.current.showModal()}
        className="text-sm text-red-700 underline dark:text-red-400"
      >
        Eliminar
      </button>

      <dialog
        ref={dialogo}
        aria-labelledby="titulo-eliminar"
        className="m-auto w-full max-w-sm rounded-lg border border-black/20 bg-white p-6 text-black backdrop:bg-black/50 dark:border-white/20 dark:bg-neutral-900 dark:text-white"
      >
        <h2 id="titulo-eliminar" className="text-lg font-semibold">
          ¿Eliminar este artículo?
        </h2>
        <p className="mt-2 text-sm">
          Se eliminará &quot;{titulo}&quot; junto con sus imágenes. Esta acción no se puede
          deshacer.
        </p>
        <div className="mt-6 flex justify-end gap-4">
          <button
            type="button"
            autoFocus
            onClick={() => dialogo.current.close()}
            className="text-sm underline opacity-70"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="rounded-lg bg-red-700 px-4 py-2 text-sm text-white"
          >
            Sí, eliminar
          </button>
        </div>
      </dialog>
    </>
  );
}