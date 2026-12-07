import { describe, expect, it } from "vitest";
import { MENSAJES_USUARIOS, ROLES, detalleEliminar, nombreRol } from "@/lib/usuarios";

describe("nombreRol", () => {
  it("traduce cada rol de la API a su nombre en español", () => {
    expect(nombreRol("admin")).toBe("Administrador");
    expect(nombreRol("editor")).toBe("Editor");
    expect(nombreRol("user")).toBe("Lector");
  });

  it("si el rol no se conoce lo devuelve tal cual", () => {
    expect(nombreRol("moderador")).toBe("moderador");
  });
});

describe("ROLES", () => {
  it("ofrece exactamente los tres roles que acepta la API", () => {
    expect(ROLES.map((rol) => rol.valor)).toEqual(["admin", "editor", "user"]);
  });
});

describe("MENSAJES_USUARIOS", () => {
  it("los avisos de éxito y de error se distinguen por ok", () => {
    expect(MENSAJES_USUARIOS.creado.ok).toBe(true);
    expect(MENSAJES_USUARIOS.actualizado.ok).toBe(true);
    expect(MENSAJES_USUARIOS.eliminado.ok).toBe(true);
    expect(MENSAJES_USUARIOS.conposts.ok).toBe(false);
    expect(MENSAJES_USUARIOS.error.ok).toBe(false);
  });
});

describe("detalleEliminar", () => {
  it("menciona el nombre y el correo de la cuenta", () => {
    const texto = detalleEliminar("Ana", "ana@example.com");

    expect(texto).toContain('"Ana"');
    expect(texto).toContain("ana@example.com");
  });

  it("avisa que los comentarios de la cuenta también se eliminan", () => {
    expect(detalleEliminar("Ana", "ana@example.com")).toContain("comentarios");
  });
});