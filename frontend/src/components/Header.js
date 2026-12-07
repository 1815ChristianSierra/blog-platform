import Link from "next/link";
import { cerrarSesion } from "@/app/login/actions";
import { getSession } from "@/lib/session";

export default async function Header() {
  const sesion = await getSession();

  return (
    <header className="border-b border-black/10 dark:border-white/20">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <Link href="/" className="font-bold">
          Blog Platform
        </Link>

        <nav className="flex items-center gap-4 text-sm">
          {sesion ? (
            <>
              {(sesion.rol === "admin" || sesion.rol === "editor") && (
                <Link href="/panel" className="underline">
                  Panel
                </Link>
              )}
              <span className="opacity-70">
                {sesion.name} · {sesion.rol}
              </span>
              <form action={cerrarSesion}>
                <button type="submit" className="underline">
                  Cerrar sesión
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="underline">
                Iniciar sesión
              </Link>
              <Link href="/registro" className="underline">
                Registrarse
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}