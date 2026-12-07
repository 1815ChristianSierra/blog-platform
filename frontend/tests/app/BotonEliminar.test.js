import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import BotonEliminar from "@/app/panel/BotonEliminar";

// jsdom no implementa <dialog>: se simula abrir y cerrar con el atributo "open"
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute("open");
  };
});

function dibujar() {
  const alEnviar = vi.fn((evento) => evento.preventDefault());
  render(
    <form onSubmit={alEnviar}>
      <BotonEliminar titulo="Mi artículo" />
    </form>,
  );
  return alEnviar;
}

describe("BotonEliminar", () => {
  it("al inicio el diálogo está cerrado", () => {
    dibujar();

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Eliminar" })).toBeInTheDocument();
  });

  it("al pulsar Eliminar muestra la confirmación con el título del artículo", () => {
    const alEnviar = dibujar();

    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));

    expect(screen.getByRole("dialog")).toHaveTextContent("Mi artículo");
    expect(alEnviar).not.toHaveBeenCalled();
  });

  it("sin textos propios pregunta por el artículo", () => {
    dibujar();

    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));

    expect(screen.getByRole("dialog")).toHaveTextContent("¿Eliminar este artículo?");
  });

  it("acepta una pregunta y un detalle propios", () => {
    render(
      <form>
        <BotonEliminar
          titulo="Redes"
          pregunta="¿Eliminar esta categoría?"
          detalle='Se eliminará "Redes". Los artículos no se borran.'
        />
      </form>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));

    expect(screen.getByRole("dialog")).toHaveTextContent("¿Eliminar esta categoría?");
    expect(screen.getByRole("dialog")).toHaveTextContent("Los artículos no se borran.");
  });

  it("cada botón de una lista tiene su propio título de diálogo", () => {
    render(
      <>
        <form>
          <BotonEliminar titulo="Uno" />
        </form>
        <form>
          <BotonEliminar titulo="Dos" />
        </form>
      </>,
    );

    fireEvent.click(screen.getAllByRole("button", { name: "Eliminar" })[1]);

    // El diálogo abierto se nombra con su propio título, no con el del primero
    expect(screen.getByRole("dialog", { name: "¿Eliminar este artículo?" })).toHaveTextContent("Dos");
  });

  it("Cancelar cierra el diálogo y no envía el formulario", () => {
    const alEnviar = dibujar();

    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(alEnviar).not.toHaveBeenCalled();
  });

  it("Sí, eliminar envía el formulario", () => {
    const alEnviar = dibujar();

    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
    fireEvent.click(screen.getByRole("button", { name: "Sí, eliminar" }));

    expect(alEnviar).toHaveBeenCalledTimes(1);
  });
});