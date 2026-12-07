import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LoginForm from "./LoginForm";

export const metadata = { title: "Iniciar sesión | Blog Platform" };

export default async function LoginPage({ searchParams }) {
  // Si ya hay sesión, no tiene sentido mostrar el formulario
  if (await getSession()) redirect("/");

  const sp = await searchParams;
  const reciénRegistrado = sp.registrado === "1";

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Iniciar sesión</h1>

      {reciénRegistrado && (
        <p role="status" className="text-sm text-green-700 dark:text-green-400">
          Cuenta creada correctamente. Ya puedes iniciar sesión.
        </p>
      )}

      <LoginForm />

      <p className="text-sm opacity-70">
        ¿No tienes cuenta?{" "}
        <Link href="/registro" className="underline">
          Regístrate
        </Link>
      </p>
    </main>
  );
}