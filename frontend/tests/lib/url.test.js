import { describe, expect, it } from "vitest";
import { construirUrl } from "@/lib/url";

describe("construirUrl", () => {
  it("sin parámetros devuelve solo la base", () => {
    expect(construirUrl("/")).toBe("/");
    expect(construirUrl("/", {})).toBe("/");
  });

  it("agrega los parámetros con valor", () => {
    expect(construirUrl("/", { category: "nodejs", page: 2 })).toBe(
      "/?category=nodejs&page=2"
    );
  });

  it("omite los valores vacíos o indefinidos", () => {
    expect(construirUrl("/", { search: "", tag: undefined, page: 3 })).toBe("/?page=3");
  });

  it("codifica los caracteres especiales", () => {
    expect(construirUrl("/", { search: "a b&c" })).toBe("/?search=a+b%26c");
  });
});