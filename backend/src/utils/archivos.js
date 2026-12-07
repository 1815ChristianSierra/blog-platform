import fs from "fs";
import path from "path";
import { UPLOADS_DIR } from "../config/uploads.js";

// Borra el archivo físico de uploads (si ya no existe, no pasa nada)
export async function borrarArchivo(filePath) {
  await fs.promises
    .unlink(path.join(UPLOADS_DIR, path.basename(filePath)))
    .catch(() => {});
}