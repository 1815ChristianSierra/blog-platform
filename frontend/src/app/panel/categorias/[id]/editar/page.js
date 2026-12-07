import EditarCatalogo from "../../../catalogos/EditarCatalogo";

export const metadata = { title: "Editar categoría | Blog Platform" };
export const dynamic = "force-dynamic";

export default function EditarCategoriaPage({ params }) {
  return <EditarCatalogo tipo="categorias" params={params} />;
}