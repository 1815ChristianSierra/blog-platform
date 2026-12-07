import dotenv from "dotenv";
import os from "os";
import path from "path";

dotenv.config({ quiet: true });

// Misma conexión que desarrollo, pero siempre contra la base blog_test.
// Si existe TEST_DATABASE_URL (por ejemplo en CI), se usa esa.
function urlDePruebas() {
  if (process.env.TEST_DATABASE_URL) return process.env.TEST_DATABASE_URL;

  const base = process.env.DATABASE_URL;
  if (!base) {
    throw new Error("Falta DATABASE_URL (backend/.env) para derivar la base de pruebas.");
  }

  const url = new URL(base);
  url.pathname = "/blog_test";
  return url.toString();
}

export const TEST_ENV = {
  DATABASE_URL: urlDePruebas(),
  // En CI cada build define su propia carpeta (TEST_UPLOADS_DIR) para que dos
  // ejecuciones simultáneas no se pisen las subidas.
  UPLOADS_DIR: process.env.TEST_UPLOADS_DIR ?? path.join(os.tmpdir(), "blog-uploads-test"),
  JWT_SECRET: process.env.JWT_SECRET ?? "secreto-de-pruebas",
};