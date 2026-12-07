import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ComentarioForm from "@/components/ComentarioForm";

describe("ComentarioForm", () => {
  it("muestra el campo del comentario, vacío y obligatorio", () => {
    render(<ComentarioForm accion={vi.fn()} />);

    const campo = screen.getByLabelText("Escribe un comentario");

    expect(campo).toHaveValue("");
    expect(campo).toBeRequired();
  });

  it("limita el comentario a 1000 caracteres, igual que la API", () => {
    render(<ComentarioForm accion={vi.fn()} />);

    expect(screen.getByLabelText("Escribe un comentario")).toHaveAttribute("maxlength", "1000");
  });

  it("muestra el botón para publicar", () => {
    render(<ComentarioForm accion={vi.fn()} />);

    expect(screen.getByRole("button", { name: "Publicar comentario" })).toBeEnabled();
  });

  it("no muestra errores al principio", () => {
    render(<ComentarioForm accion={vi.fn()} />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});