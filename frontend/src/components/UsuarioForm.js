"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ROLES } from "@/lib/usuarios";

const campo =
  "w-full rounded-lg border border-black/20 bg-transparent px-3 py-2 dark:border-white/20";

// Formulario para crear o editar un usuario.
// En edición la contraseña es opcional; si es la propia cuenta del admin, el rol no se puede cambiar.
export default function UsuarioForm({
  accion,
  inicial,
  contrasenaObligatoria,
  esPropio,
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
        Correo electrónico
        <input
          type="email"
          name="email"
          required
          maxLength={255}
          defaultValue={v.email}
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        {contrasenaObligatoria ? "Contraseña" : "Nueva contraseña (opcional)"}
        <input
          type="password"
          name="password"
          required={contrasenaObligatoria}
          minLength={8}
          maxLength={255}
          autoComplete="new-password"
          className={campo}
        />
        <span className="text-xs opacity-70">
          {contrasenaObligatoria
            ? "Mínimo 8 caracteres."
            : "Déjala vacía para conservar la actual. Si la cambias, mínimo 8 caracteres."}
        </span>
      </label>

      {esPropio ? (
        <div className="flex flex-col gap-1 text-sm">
          <span>Rol</span>
          {/* Un campo deshabilitado no se envía: el rol actual va en uno oculto */}
          <input type="hidden" name="role" value={v.role} />
          <select
            aria-label="Rol"
            value={v.role}
            disabled
            onChange={() => {}}
            className={`${campo} opacity-60`}
          >
            {ROLES.map((rol) => (
              <option key={rol.valor} value={rol.valor}>
                {rol.nombre}
              </option>
            ))}
          </select>
          <span className="text-xs opacity-70">No puedes cambiar tu propio rol.</span>
        </div>
      ) : (
        <label className="flex flex-col gap-1 text-sm">
          Rol
          <select name="role" defaultValue={v.role} className={campo}>
            {ROLES.map((rol) => (
              <option key={rol.valor} value={rol.valor}>
                {rol.nombre}
              </option>
            ))}
          </select>
          <span className="text-xs opacity-70">
            El cambio de rol se aplica la próxima vez que el usuario inicie sesión.
          </span>
        </label>
      )}

      <label className="flex flex-col gap-1 text-sm">
        Descripción
        <textarea
          name="descripcion"
          rows={3}
          defaultValue={v.descripcion}
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Facebook (URL)
        <input
          type="url"
          name="urlfacebook"
          maxLength={255}
          defaultValue={v.urlfacebook}
          placeholder="https://facebook.com/..."
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Instagram (URL)
        <input
          type="url"
          name="urlinstagram"
          maxLength={255}
          defaultValue={v.urlinstagram}
          placeholder="https://instagram.com/..."
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        YouTube (URL)
        <input
          type="url"
          name="urlyoutube"
          maxLength={255}
          defaultValue={v.urlyoutube}
          placeholder="https://youtube.com/..."
          className={campo}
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