import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  haySesionActiva,
  iniciarSesion,
  validarSesion,
  cerrarSesion,
} from "../../src/utils/sesiones.js";

describe("sesiones", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cerrarSesion(900, "jti-a");
    cerrarSesion(900, "jti-b");
    vi.useRealTimers();
  });

  it("sin iniciar no hay sesión activa", () => {
    expect(haySesionActiva(900)).toBeFalsy();
  });

  it("al iniciar sesión queda activa y el jti vigente es válido", () => {
    iniciarSesion(900, "jti-a");
    expect(haySesionActiva(900)).toBeTruthy();
    expect(validarSesion(900, "jti-a")).toBeTruthy();
  });

  it("un jti distinto al vigente no es válido", () => {
    iniciarSesion(900, "jti-a");
    expect(validarSesion(900, "jti-b")).toBeFalsy();
  });

  it("cerrar con el jti vigente libera la sesión", () => {
    iniciarSesion(900, "jti-a");
    cerrarSesion(900, "jti-a");
    expect(haySesionActiva(900)).toBeFalsy();
  });

  it("cerrar con un jti que no es el vigente no toca la sesión", () => {
    iniciarSesion(900, "jti-a");
    cerrarSesion(900, "jti-b");
    expect(haySesionActiva(900)).toBeTruthy();
  });

  it("expira tras 16 minutos de inactividad", () => {
    iniciarSesion(900, "jti-a");
    vi.advanceTimersByTime(16 * 60 * 1000);
    expect(haySesionActiva(900)).toBeFalsy();
  });
});