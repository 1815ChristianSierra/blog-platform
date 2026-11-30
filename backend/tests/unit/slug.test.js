import { describe, it, expect } from "vitest";
import * as slugModule from "../../src/utils/slug.js";

const slugify = slugModule.slugify ?? slugModule.default;

describe("slugify", () => {
  it("pasa a minúsculas", () => {
    expect(slugify("Hola")).toBe("hola");
  });

  it("quita acentos y la ñ", () => {
    expect(slugify("Diseño")).toBe("diseno");
    expect(slugify("Canción")).toBe("cancion");
  });

  it("separa palabras con guiones", () => {
    expect(slugify("Hola Mundo")).toBe("hola-mundo");
  });

  it("no deja guiones al inicio ni al final", () => {
    expect(slugify("  Hola  ")).toBe("hola");
  });
});