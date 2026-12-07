// Sonar lee los reportes de cobertura desde la raíz del repositorio, pero cada
// paquete (backend y frontend) escribe rutas relativas a su propia carpeta
// ("src/app.js"). Este script copia los reportes agregando el prefijo del
// paquete ("backend/src/app.js") para que Sonar encuentre cada archivo.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const salida = path.join(raiz, "sonar-coverage");
fs.mkdirSync(salida, { recursive: true });

let errores = 0;

for (const paquete of ["backend", "frontend"]) {
  const origen = path.join(raiz, paquete, "coverage", "lcov.info");

  if (!fs.existsSync(origen)) {
    console.error(`No existe ${origen}. Corre antes "npm run test:coverage" en ${paquete}.`);
    errores += 1;
    continue;
  }

  const texto = fs
    .readFileSync(origen, "utf8")
    .replace(/^SF:(.+)$/gm, (_linea, ruta) => `SF:${paquete}/${ruta.trim().replace(/\\/g, "/")}`);

  fs.writeFileSync(path.join(salida, `${paquete}.lcov`), texto);
  console.log(`${paquete}: ${(texto.match(/^SF:/gm) ?? []).length} archivos con cobertura`);
}

process.exit(errores > 0 ? 1 : 0);