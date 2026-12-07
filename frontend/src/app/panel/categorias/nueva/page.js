import NuevoCatalogo from "../../catalogos/NuevoCatalogo";

export const metadata = { title: "Nueva categoría | Blog Platform" };
export const dynamic = "force-dynamic";

export default function NuevaCategoriaPage() {
  return <NuevoCatalogo tipo="categorias" />;
}