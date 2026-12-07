import CatalogoForm from "@/components/CatalogoForm";
import { getCatalogo } from "@/lib/catalogos";
import { requerirRol } from "@/lib/session";
import { crearElemento } from "./actions";

const VACIO = { name: "", slug: "", description: "" };

// Formulario para crear una categoría o una etiqueta
export default async function NuevoCatalogo({ tipo }) {
  const catalogo = getCatalogo(tipo);
  await requerirRol("admin", "editor");

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-8 text-3xl font-bold">{catalogo.nueva}</h1>
      <CatalogoForm
        // bind fija el tipo: la acción recibe (tipo, estadoPrevio, formData)
        accion={crearElemento.bind(null, tipo)}
        inicial={VACIO}
        conDescripcion={catalogo.conDescripcion}
        textoBoton={catalogo.crear}
        volverA={`/panel/${tipo}`}
      />
    </main>
  );
}