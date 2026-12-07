import Link from "next/link";
import { redirect } from "next/navigation";
import { apiGet, primerArreglo } from "@/lib/api";
import { getCatalogo } from "@/lib/catalogos";
import { requerirRol } from "@/lib/session";
import BotonEliminar from "../BotonEliminar";
import { eliminarElemento } from "./actions";

// Lista de categorías o etiquetas del panel. Solo un admin puede eliminar.
export default async function ListaCatalogo({ tipo, searchParams }) {
  const catalogo = getCatalogo(tipo);
  const sesion = await requerirRol("admin", "editor");
  const sp = await searchParams;

  const clave = typeof sp.mensaje === "string" ? sp.mensaje : "";
  const aviso = Object.hasOwn(catalogo.mensajes, clave) ? catalogo.mensajes[clave] : null;

  const res = await apiGet(catalogo.api, sesion.token);
  if (res.status === 401) redirect("/login");

  // La API responde 404 cuando todavía no hay ninguno
  const error = !res.ok && res.status !== 404;
  const items = res.ok ? primerArreglo(res.cuerpo?.data) : [];
  const puedeEliminar = sesion.rol === "admin";

  return (
    <main className="mx-auto max-w-5xl p-8">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/panel" className="text-sm underline opacity-70">
            ← Volver al panel
          </Link>
          <h1 className="mt-2 text-3xl font-bold">{catalogo.titulo}</h1>
          <p className="mt-2 opacity-70">{catalogo.descripcion}</p>
        </div>
        <Link
          href={`/panel/${tipo}/nueva`}
          className="rounded-lg bg-black px-4 py-2 text-sm text-white dark:bg-white dark:text-black"
        >
          {catalogo.nueva}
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
        <p className="text-red-700 dark:text-red-400">{catalogo.errorLista}</p>
      ) : items.length === 0 ? (
        <p className="opacity-70">{catalogo.vacio}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-black/20 dark:border-white/20">
                <th className="py-2 pr-4 font-semibold">Nombre</th>
                <th className="py-2 pr-4 font-semibold">Slug</th>
                {catalogo.conDescripcion && (
                  <th className="py-2 pr-4 font-semibold">Descripción</th>
                )}
                <th className="py-2 font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-black/10 dark:border-white/10"
                >
                  <td className="py-3 pr-4">{item.name}</td>
                  <td className="py-3 pr-4 opacity-70">{item.slug}</td>
                  {catalogo.conDescripcion && (
                    <td className="py-3 pr-4 opacity-70">{item.description ?? "—"}</td>
                  )}
                  <td className="py-3">
                    <div className="flex items-center gap-4">
                      <Link href={`/panel/${tipo}/${item.id}/editar`} className="underline">
                        Editar
                      </Link>
                      {puedeEliminar && (
                        <form action={eliminarElemento}>
                          <input type="hidden" name="tipo" value={tipo} />
                          <input type="hidden" name="id" value={item.id} />
                          <BotonEliminar
                            titulo={item.name}
                            pregunta={catalogo.pregunta}
                            detalle={catalogo.detalle(item.name)}
                          />
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}