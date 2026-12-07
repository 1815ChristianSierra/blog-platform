import Link from "next/link";
import { redirect } from "next/navigation";
import { apiGet, primerArreglo } from "@/lib/api";
import { requerirRol } from "@/lib/session";
import { MENSAJES_USUARIOS, detalleEliminar, nombreRol } from "@/lib/usuarios";
import BotonEliminar from "../BotonEliminar";
import { eliminarUsuario } from "./actions";

export const metadata = { title: "Usuarios | Blog Platform" };
export const dynamic = "force-dynamic";

// Lista de usuarios: solo la ve el admin
export default async function UsuariosPage({ searchParams }) {
  const sesion = await requerirRol("admin");
  const sp = await searchParams;

  const clave = typeof sp.mensaje === "string" ? sp.mensaje : "";
  const aviso = Object.hasOwn(MENSAJES_USUARIOS, clave) ? MENSAJES_USUARIOS[clave] : null;

  const res = await apiGet("/users", sesion.token);
  if (res.status === 401) redirect("/login");

  const error = !res.ok && res.status !== 404;
  const usuarios = res.ok ? primerArreglo(res.cuerpo?.data) : [];

  return (
    <main className="mx-auto max-w-5xl p-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/panel" className="text-sm underline opacity-70">
            ← Volver al panel
          </Link>
          <h1 className="mt-2 text-3xl font-bold">Usuarios</h1>
          <p className="mt-2 opacity-70">Cuentas del blog y su rol.</p>
        </div>
        <Link
          href="/panel/usuarios/nuevo"
          className="rounded-lg bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black"
        >
          Nuevo usuario
        </Link>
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
          No se pudieron cargar los usuarios. Intenta de nuevo en unos minutos.
        </p>
      ) : usuarios.length === 0 ? (
        <p className="opacity-70">Todavía no hay usuarios.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/20 dark:border-white/20">
                <th className="py-2 pr-4 font-semibold">Nombre</th>
                <th className="py-2 pr-4 font-semibold">Correo</th>
                <th className="py-2 pr-4 font-semibold">Rol</th>
                <th className="py-2 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario) => {
                // La API no deja eliminar la propia cuenta: ni se ofrece el botón
                const esPropio = usuario.email === sesion.email;
                return (
                  <tr
                    key={usuario.id}
                    className="border-b border-black/10 dark:border-white/10"
                  >
                    <td className="py-3 pr-4">
                      {usuario.name}
                      {esPropio && <span className="ml-2 text-xs opacity-70">(tú)</span>}
                    </td>
                    <td className="py-3 pr-4 opacity-70">{usuario.email}</td>
                    <td className="py-3 pr-4">{nombreRol(usuario.role)}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-4">
                        <Link
                          href={`/panel/usuarios/${usuario.id}/editar`}
                          className="underline"
                        >
                          Editar
                        </Link>
                        {!esPropio && (
                          <form action={eliminarUsuario}>
                            <input type="hidden" name="id" value={usuario.id} />
                            <BotonEliminar
                              titulo={usuario.name}
                              pregunta="¿Eliminar este usuario?"
                              detalle={detalleEliminar(usuario.name, usuario.email)}
                            />
                          </form>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}