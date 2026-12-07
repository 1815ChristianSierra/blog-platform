import { describe, expect, it } from "vitest";
import { urlImagen } from "@/lib/imagen";

// NEXT_PUBLIC_API_URL vale http://api.test en las pruebas (vitest.config.mjs)
describe("urlImagen", () => {
  it("convierte una ruta /uploads en URL del backend", () => {
    expect(urlImagen("/uploads/abc.png")).toBe("http://api.test/uploads/abc.png");
  });

  it("deja igual una URL http(s) completa", () => {
    expect(urlImagen("https://cdn.ejemplo.com/a.jpg")).toBe("https://cdn.ejemplo.com/a.jpg");
  });

  it("ignora rutas que no son imágenes válidas (datos de ejemplo)", () => {
    expect(urlImagen("blog/14.jpg")).toBeNull();
    expect(urlImagen("javascript:alert(1)")).toBeNull();
  });

  it("devuelve null si no hay valor o no es texto", () => {
    expect(urlImagen(null)).toBeNull();
    expect(urlImagen(undefined)).toBeNull();
    expect(urlImagen("")).toBeNull();
    expect(urlImagen(123)).toBeNull();
  });
});