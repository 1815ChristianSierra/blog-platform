import { describe, it, expect } from "vitest";
import { parseId } from "../../src/utils/id.js";

describe("parseId", () => {
  it("acepta enteros positivos", () => {
    expect(parseId("5")).toBe(5);
    expect(parseId("2147483647")).toBe(2147483647);
  });

  it("rechaza valores no numéricos", () => {
    expect(parseId("abc")).toBeNull();
    expect(parseId("1.5")).toBeNull();
    expect(parseId("12abc")).toBeNull();
    expect(parseId("")).toBeNull();
  });

  it("rechaza cero, negativos y fuera de rango", () => {
    expect(parseId("0")).toBeNull();
    expect(parseId("-1")).toBeNull();
    expect(parseId("2147483648")).toBeNull();
  });
});