import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CatalogoForm from "@/components/CatalogoForm";

const inicial = { name: "Redes", slug: "redes", description: "Todo sobre redes" };

function dibujar(props = {}) {
  render(
    <CatalogoForm
      accion={vi.fn()}
      inicial={inicial}
      conDescripcion
      textoBoton="Guardar cambios"
      volverA="/panel/categorias"
      {...props}
    />,
  );
}

describe("CatalogoForm", () => {
  it("muestra los valores iniciales", () => {
    dibujar();

    expect(screen.getByLabelText("Nombre")).toHaveValue("Redes");
    expect(screen.getByLabelText(/slug/i)).toHaveValue("redes");
    expect(screen.getByLabelText("Descripción")).toHaveValue("Todo sobre redes");
  });

  it("sin descripción (etiquetas) no muestra ese campo", () => {
    dibujar({ conDescripcion: false });

    expect(screen.queryByLabelText("Descripción")).not.toBeInTheDocument();
  });

  it("el nombre es obligatorio", () => {
    dibujar();

    expect(screen.getByLabelText("Nombre")).toBeRequired();
  });

  it("muestra el texto del botón y el enlace para cancelar", () => {
    dibujar();

    expect(screen.getByRole("button", { name: "Guardar cambios" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cancelar" })).toHaveAttribute("href", "/panel/categorias");
  });
});