"use client";

import Link from "next/link";
import { useActionState } from "react";

const campo =
  "w-full rounded-lg border border-black/20 bg-transparent px-3 py-2 dark:border-white/20";

// Formulario para crear o editar una categoría o una etiqueta
export default function CatalogoForm({
  accion,
  inicial,
  conDescripcion,
  textoBoton,
  volverA,
}) {
  const [estado, ejecutar, pendiente] = useActionState(accion, null);

  // Si el envío falló, se vuelven a mostrar los valores que escribió el usuario
  const v = estado?.valores ?? inicial;

  return (
    // key: al fallar, el formulario se recrea con los valores devueltos
    <form
      key={estado?.intento ?? "inicial"}
      action={ejecutar}
      className="flex flex-col gap-5"
    >
      <label className="flex flex-col gap-1 text-sm">
        Nombre
        <input
          type="text"
          name="name"
          required
          maxLength={255}
          defaultValue={v.name}
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Slug (dirección en la URL)
        <input
          type="text"
          name="slug"
          maxLength={255}
          defaultValue={v.slug}
          placeholder="Déjalo vacío para generarlo desde el nombre"
          className={campo}
        />
      </label>

      {conDescripcion && (
        <label className="flex flex-col gap-1 text-sm">
          Descripción
          <textarea
            name="description"
            rows={3}
            defaultValue={v.description}
            className={campo}
          />
        </label>
      )}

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

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={pendiente}
          className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
        >
          {pendiente ? "Guardando..." : textoBoton}
        </button>
        <Link href={volverA} className="text-sm underline opacity-70">
          Cancelar
        </Link>
      </div>
    </form>
  );
}