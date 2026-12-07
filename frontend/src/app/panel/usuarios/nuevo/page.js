import UsuarioForm from "@/components/UsuarioForm";
import { requerirRol } from "@/lib/session";
import { crearUsuario } from "../actions";

export const metadata = { title: "Nuevo usuario | Blog Platform" };
export const dynamic = "force-dynamic";

// Por defecto un usuario nuevo es lector: el rol con menos permisos
const VACIO = {
  name: "",
  email: "",
  role: "user",
  descripcion: "",
  urlfacebook: "",
  urlinstagram: "",
  urlyoutube: "",
};

export default async function NuevoUsuarioPage() {
  await requerirRol("admin");

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-8 text-3xl font-bold">Nuevo usuario</h1>
      <UsuarioForm
        accion={crearUsuario}
        inicial={VACIO}
        contrasenaObligatoria
        esPropio={false}
        textoBoton="Crear usuario"
        volverA="/panel/usuarios"
      />
    </main>
  );
}