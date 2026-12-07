"use client";

import Link from "next/link";
import { useActionState } from "react";
import { urlImagen } from "@/lib/imagen";

const campo =
  "w-full rounded-lg border border-black/20 bg-transparent px-3 py-2 dark:border-white/20";

const ESTADOS = [
  ["draft", "Borrador"],
  ["published", "Publicado"],
  ["archived", "Archivado"],
];

// Grupo de casillas (categorías o etiquetas)
function Casillas({ titulo, nombre, opciones, marcadas }) {
  if (opciones.length === 0) return null;

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 text-sm">{titulo}</legend>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {opciones.map((opcion) => (
          <label key={opcion.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name={nombre}
              value={opcion.id}
              defaultChecked={marcadas.includes(opcion.id)}
            />
            {opcion.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function PostForm({
  accion,
  categorias,
  etiquetas,
  inicial,
  textoBoton,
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
      <input type="hidden" name="publishedAt" value={v.publishedAt ?? ""} />
      <input type="hidden" name="featuredImage" value={v.featuredImage ?? ""} />

      <label className="flex flex-col gap-1 text-sm">
        Título
        <input
          type="text"
          name="title"
          required
          maxLength={255}
          defaultValue={v.title}
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Slug (dirección del artículo)
        <input
          type="text"
          name="slug"
          maxLength={255}
          defaultValue={v.slug}
          placeholder="Déjalo vacío para generarlo desde el título"
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Resumen
        <textarea
          name="summary"
          rows={3}
          defaultValue={v.summary}
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Contenido
        <textarea
          name="content"
          required
          rows={14}
          defaultValue={v.content}
          className={campo}
        />
      </label>

      <div className="flex flex-col gap-2 text-sm">
        <label htmlFor="imagen">
          Imagen destacada (JPG, PNG, WEBP o GIF, máx. 8 MB)
        </label>
        {urlImagen(v.featuredImage) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={urlImagen(v.featuredImage)}
            alt="Imagen destacada actual"
            className="max-h-40 w-fit rounded-lg border border-black/20 dark:border-white/20"
          />
        )}
        <input
          id="imagen"
          type="file"
          name="imagen"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className={campo}
        />
        {urlImagen(v.featuredImage) && (
          <label className="flex items-center gap-2">
            <input type="checkbox" name="quitarImagen" />
            Quitar la imagen destacada (si eliges una nueva, se usa la nueva)
          </label>
        )}
      </div>

      <label className="flex flex-col gap-1 text-sm">
        Estado
        <select name="status" defaultValue={v.status} className={campo}>
          {ESTADOS.map(([valor, etiqueta]) => (
            <option key={valor} value={valor} className="text-black">
              {etiqueta}
            </option>
          ))}
        </select>
      </label>

      <Casillas
        titulo="Categorías"
        nombre="categoryIds"
        opciones={categorias}
        marcadas={v.categoryIds}
      />
      <Casillas
        titulo="Etiquetas"
        nombre="tagIds"
        opciones={etiquetas}
        marcadas={v.tagIds}
      />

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
        <Link href="/panel" className="text-sm underline opacity-70">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
