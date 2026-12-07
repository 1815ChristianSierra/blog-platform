import { describe, expect, it } from "vitest";
import { formatearFecha } from "@/lib/format";

describe("formatearFecha", () => {
  it("da formato largo en español", () => {
    const texto = formatearFecha("2026-11-30T12:00:00.000Z");
    expect(texto).toContain("noviembre");
    expect(texto).toContain("2026");
    expect(texto).toContain("30");
  });

  it("devuelve texto vacío si no hay fecha", () => {
    expect(formatearFecha(null)).toBe("");
    expect(formatearFecha(undefined)).toBe("");
    expect(formatearFecha("")).toBe("");
  });

  it("devuelve texto vacío si la fecha no es válida", () => {
    expect(formatearFecha("no-es-fecha")).toBe("");
  });
});