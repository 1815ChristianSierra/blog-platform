"use client";

import { useActionState } from "react";
import { registrarUsuario } from "./actions";

const campo =
  "w-full rounded-lg border border-black/20 bg-transparent px-3 py-2 dark:border-white/20";

export default function RegistroForm() {
  const [estado, accion, pendiente] = useActionState(registrarUsuario, null);

  return (
    <form action={accion} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        Nombre
        <input
          type="text"
          name="name"
          required
          maxLength={255}
          autoComplete="name"
          defaultValue={estado?.name ?? ""}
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
          autoComplete="email"
          defaultValue={estado?.email ?? ""}
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Contraseña (mínimo 8 caracteres)
        <input
          type="password"
          name="password"
          required
          minLength={8}
          autoComplete="new-password"
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Confirmar contraseña
        <input
          type="password"
          name="confirmar"
          required
          minLength={8}
          autoComplete="new-password"
          className={campo}
        />
      </label>

      {estado?.errores?.length > 0 && (
        <ul role="alert" className="list-disc pl-5 text-sm text-red-700 dark:text-red-400">
          {estado.errores.map((mensaje) => (
            <li key={mensaje}>{mensaje}</li>
          ))}
        </ul>
      )}

      <button
        type="submit"
        disabled={pendiente}
        className="rounded-lg bg-black px-4 py-2 text-white disabled:opacity-50 dark:bg-white dark:text-black"
      >
        {pendiente ? "Creando cuenta..." : "Crear cuenta"}
      </button>
    </form>
  );
}