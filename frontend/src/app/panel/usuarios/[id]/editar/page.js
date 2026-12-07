import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import UsuarioForm from "@/components/UsuarioForm";
import { apiGet } from "@/lib/api";
import { requerirRol } from "@/lib/session";
import { actualizarUsuario } from "../../actions";

export const metadata = { title: "Editar usuario | Blog Platform" };
export const dynamic = "force-dynamic";

export default async function EditarUsuarioPage({ params }) {
  const sesion = await requerirRol("admin");
  const { id } = await params;

  if (!/^\d+$/.test(id)) notFound();

  const res = await apiGet(`/users/${id}`, sesion.token);

  if (res.status === 401) redirect("/login");
  if (res.status === 404) notFound();

  const usuario = res.cuerpo?.data;

  if (!res.ok || !usuario) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <p className="text-red-700 dark:text-red-400">
          No se pudo cargar el usuario. Intenta de nuevo en unos minutos.
        </p>
        <Link href="/panel/usuarios" className="mt-4 inline-block underline">
          Volver a usuarios
        </Link>
      </main>
    );
  }

  const inicial = {
    name: usuario.name ?? "",
    email: usuario.email ?? "",
    role: usuario.role ?? "user",
    descripcion: usuario.descripcion ?? "",
    urlfacebook: usuario.urlfacebook ?? "",
    urlinstagram: usuario.urlinstagram ?? "",
    urlyoutube: usuario.urlyoutube ?? "",
  };

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-8 text-3xl font-bold">Editar usuario</h1>
      <UsuarioForm
        // bind fija el id: la acción recibe (id, estadoPrevio, formData)
        accion={actualizarUsuario.bind(null, id)}
        inicial={inicial}
        contrasenaObligatoria={false}
        // La API no deja que un admin cambie su propio rol
        esPropio={usuario.email === sesion.email}
        textoBoton="Guardar cambios"
        volverA="/panel/usuarios"
      />
    </main>
  );
}