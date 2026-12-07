import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ListaComentarios from "@/components/ListaComentarios";

const comentarios = [
  {
    id: 1,
    content: "Primer comentario",
    createdAt: "2026-11-30T10:00:00.000Z",
    author: { id: 10, name: "Ana" },
  },
  {
    id: 2,
    content: "Segundo comentario",
    createdAt: "2026-12-01T10:00:00.000Z",
    author: { id: 11, name: "Beto" },
  },
];

function dibujar(props = {}) {
  return render(
    <ListaComentarios
      comentarios={comentarios}
      sesion={null}
      autorPostId={20}
      slug="mi-articulo"
      eliminar={vi.fn()}
      {...props}
    />,
  );
}

describe("ListaComentarios", () => {
  it("sin comentarios invita a escribir el primero", () => {
    dibujar({ comentarios: [] });

    expect(screen.getByText(/Todavía no hay comentarios/)).toBeInTheDocument();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("muestra el autor, la fecha y el texto de cada comentario", () => {
    dibujar();

    const primero = screen.getAllByRole("listitem")[0];

    expect(within(primero).getByText("Ana")).toBeInTheDocument();
    expect(within(primero).getByText(/noviembre de 2026/)).toBeInTheDocument();
    expect(within(primero).getByText("Primer comentario")).toBeInTheDocument();
  });

  it("si el autor ya no existe lo indica", () => {
    dibujar({ comentarios: [{ ...comentarios[0], author: null }] });

    expect(screen.getByText("Usuario eliminado")).toBeInTheDocument();
  });

  it("el contenido se muestra como texto, nunca como HTML", () => {
    const peligroso = '<img src=x onerror="alert(1)"> <b>negrita</b>';
    const { container } = dibujar({ comentarios: [{ ...comentarios[0], content: peligroso }] });

    expect(screen.getByText(peligroso)).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector("b")).toBeNull();
  });

  it("un visitante sin sesión no ve botones de eliminar", () => {
    dibujar();

    expect(screen.queryByRole("button", { name: "Eliminar" })).not.toBeInTheDocument();
  });

  it("el autor solo ve el botón en su propio comentario", () => {
    dibujar({ sesion: { id: 10, rol: "user" } });

    const botones = screen.getAllByRole("button", { name: "Eliminar" });

    expect(botones).toHaveLength(1);
    expect(within(screen.getAllByRole("listitem")[0]).getByRole("button", { name: "Eliminar" })).toBe(
      botones[0],
    );
  });

  it("el dueño del artículo ve el botón en todos los comentarios", () => {
    dibujar({ sesion: { id: 20, rol: "editor" } });

    expect(screen.getAllByRole("button", { name: "Eliminar" })).toHaveLength(2);
  });

  it("un admin ve el botón en todos los comentarios", () => {
    dibujar({ sesion: { id: 99, rol: "admin" } });

    expect(screen.getAllByRole("button", { name: "Eliminar" })).toHaveLength(2);
  });

  it("otro usuario no ve ningún botón", () => {
    dibujar({ sesion: { id: 50, rol: "user" } });

    expect(screen.queryByRole("button", { name: "Eliminar" })).not.toBeInTheDocument();
  });

  it("cada formulario de eliminar lleva el id del comentario y el slug del artículo", () => {
    const { container } = dibujar({ sesion: { id: 99, rol: "admin" } });

    const ids = [...container.querySelectorAll('input[name="id"]')].map((i) => i.value);
    const slugs = [...container.querySelectorAll('input[name="slug"]')].map((i) => i.value);

    expect(ids).toEqual(["1", "2"]);
    expect(slugs).toEqual(["mi-articulo", "mi-articulo"]);
  });
});