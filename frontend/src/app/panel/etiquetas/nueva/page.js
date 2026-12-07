import NuevoCatalogo from "../../catalogos/NuevoCatalogo";

export const metadata = { title: "Nueva etiqueta | Blog Platform" };
export const dynamic = "force-dynamic";

export default function NuevaEtiquetaPage() {
  return <NuevoCatalogo tipo="etiquetas" />;
}