import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Por defecto backend/uploads; se puede cambiar con la variable UPLOADS_DIR
// (las pruebas la usan para no mezclar archivos con los de desarrollo)
export const UPLOADS_DIR = process.env.UPLOADS_DIR
  ? path.resolve(process.env.UPLOADS_DIR)
  : path.resolve(__dirname, "../../uploads");

// Se crea si no existe
fs.mkdirSync(UPLOADS_DIR, { recursive: true });