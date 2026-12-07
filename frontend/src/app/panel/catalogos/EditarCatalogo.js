import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import CatalogoForm from "@/components/CatalogoForm";
import { apiGet } from "@/lib/api";
import { getCatalogo } from "@/lib/catalogos";
import { requerirRol } from "@/lib/session";
import { actualizarElemento } from "./actions";

// Formulario para editar una categoría o una etiqueta
export default async function EditarCatalogo({ tipo, params }) {
  const catalogo = getCatalogo(tipo);
  const sesion = await requerirRol("admin", "editor");
  const { id } = await params;

  if (!/^\d+$/.test(id)) notFound();

  const res = await apiGet(`${catalogo.api}/${id}`, sesion.token);

  if (res.status === 401) redirect("/login");
  if (res.status === 404) notFound();

  const elemento = res.cuerpo?.data;

  if (!res.ok || !elemento) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <p className="text-red-700 dark:text-red-400">{catalogo.errorCarga}</p>
        <Link href={`/panel/${tipo}`} className="mt-4 inline-block underline">
          Volver a {catalogo.titulo.toLowerCase()}
        </Link>
      </main>
    );
  }

  const inicial = {
    name: elemento.name ?? "",
    slug: elemento.slug ?? "",
    description: elemento.description ?? "",
  };

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-8 text-3xl font-bold">{catalogo.editar}</h1>
      <CatalogoForm
        // bind fija el tipo y el id: la acción recibe (tipo, id, estadoPrevio, formData)
        accion={actualizarElemento.bind(null, tipo, id)}
        inicial={inicial}
        conDescripcion={catalogo.conDescripcion}
        textoBoton="Guardar cambios"
        volverA={`/panel/${tipo}`}
      />
    </main>
  );
}