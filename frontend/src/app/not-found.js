import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 p-8">
      <h1 className="text-4xl font-bold">Artículo no encontrado</h1>
      <p className="opacity-70">
        El artículo que buscas no existe o todavía no está publicado.
      </p>
      <Link href="/" className="underline">
        Volver a la portada
      </Link>
    </main>
  );
}