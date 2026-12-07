import ListaCatalogo from "../catalogos/ListaCatalogo";

export const metadata = { title: "Etiquetas | Blog Platform" };
export const dynamic = "force-dynamic";

export default function EtiquetasPage({ searchParams }) {
  return <ListaCatalogo tipo="etiquetas" searchParams={searchParams} />;
}