import { describe, expect, it } from "vitest";
import { CATALOGOS, getCatalogo } from "@/lib/catalogos";

describe("getCatalogo", () => {
  it("devuelve la configuración de categorías y etiquetas", () => {
    expect(getCatalogo("categorias")).toBe(CATALOGOS.categorias);
    expect(getCatalogo("etiquetas")).toBe(CATALOGOS.etiquetas);
  });

  it("devuelve null para nombres que no existen, incluidos los heredados de Object", () => {
    expect(getCatalogo("usuarios")).toBeNull();
    expect(getCatalogo("constructor")).toBeNull();
    expect(getCatalogo(undefined)).toBeNull();
  });

  it("solo las categorías llevan descripción y apuntan a su ruta de la API", () => {
    expect(CATALOGOS.categorias.conDescripcion).toBe(true);
    expect(CATALOGOS.categorias.api).toBe("/categories");
    expect(CATALOGOS.etiquetas.conDescripcion).toBe(false);
    expect(CATALOGOS.etiquetas.api).toBe("/tags");
  });

  it("el detalle de eliminación menciona el nombre", () => {
    expect(CATALOGOS.categorias.detalle("Redes")).toContain('"Redes"');
    expect(CATALOGOS.etiquetas.detalle("Node")).toContain('"Node"');
  });
});