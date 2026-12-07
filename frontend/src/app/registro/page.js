import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import RegistroForm from "./RegistroForm";

export const metadata = { title: "Crear cuenta | Blog Platform" };

export default async function RegistroPage() {
  // Si ya hay sesión, no tiene sentido mostrar el formulario
  if (await getSession()) redirect("/");

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Crear cuenta</h1>
      <RegistroForm />
      <p className="text-sm opacity-70">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="underline">
          Inicia sesión
        </Link>
      </p>
    </main>
  );
}