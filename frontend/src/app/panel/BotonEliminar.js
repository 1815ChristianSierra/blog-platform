"use client";

export default function BotonEliminar({ titulo }) {
  return (
    <button
      type="submit"
      onClick={(evento) => {
        if (!confirm(`¿Eliminar el artículo "${titulo}"? Esta acción no se puede deshacer.`)) {
          evento.preventDefault();
        }
      }}
      className="text-sm text-red-700 underline dark:text-red-400"
    >
      Eliminar
    </button>
  );
}