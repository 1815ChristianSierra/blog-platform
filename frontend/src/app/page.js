import { apiGet } from "@/lib/api";

// Se consulta la API en cada visita, no al compilar
export const dynamic = "force-dynamic";

export default async function Home() {
  const salud = await apiGet("/api/health");

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold">Blog Platform</h1>
      <p className="opacity-70">
        Frontend en Next.js conectado al backend Express.
      </p>

      <section className="rounded-lg border border-black/20 p-4 dark:border-white/20">
        <h2 className="mb-2 text-lg font-semibold">Estado de la API</h2>

        {salud.ok ? (
          <p className="text-green-700 dark:text-green-400">
            Conectada (HTTP {salud.status})
          </p>
        ) : (
          <p className="text-red-700 dark:text-red-400">
            Sin conexión con el backend. ¿Está encendido en el puerto 3001?
          </p>
        )}

        <pre className="mt-3 overflow-x-auto rounded bg-black/5 p-3 text-sm dark:bg-white/10">
          {JSON.stringify(salud.cuerpo, null, 2)}
        </pre>
      </section>
    </main>
  );
}