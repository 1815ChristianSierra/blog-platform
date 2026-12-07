import EditarCatalogo from "../../../catalogos/EditarCatalogo";

export const metadata = { title: "Editar etiqueta | Blog Platform" };
export const dynamic = "force-dynamic";

export default function EditarEtiquetaPage({ params }) {
  return <EditarCatalogo tipo="etiquetas" params={params} />;
}