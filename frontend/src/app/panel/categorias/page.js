import ListaCatalogo from "../catalogos/ListaCatalogo";

export const metadata = { title: "Categorías | Blog Platform" };
export const dynamic = "force-dynamic";

export default function CategoriasPage({ searchParams }) {
  return <ListaCatalogo tipo="categorias" searchParams={searchParams} />;
}