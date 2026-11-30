import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// backend/uploads
export const UPLOADS_DIR = path.resolve(__dirname, "../../uploads");

// Se crea si no existe
fs.mkdirSync(UPLOADS_DIR, { recursive: true });