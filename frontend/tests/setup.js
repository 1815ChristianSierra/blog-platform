import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Limpia lo que se dibujó en cada prueba
afterEach(() => {
  cleanup();
});