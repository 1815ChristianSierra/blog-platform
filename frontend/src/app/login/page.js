import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LoginForm from "./LoginForm";

export const metadata = { title: "Iniciar sesión | Blog Platform" };

export default async function LoginPage() {
  // Si ya hay sesión, no tiene sentido mostrar el formulario
  if (await getSession()) redirect("/");

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Iniciar sesión</h1>
      <LoginForm />
    </main>
  );
}