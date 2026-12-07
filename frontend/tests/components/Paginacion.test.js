import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Paginacion from "@/components/Paginacion";

describe("Paginacion", () => {
  it("no muestra nada si hay una sola página", () => {
    const { container } = render(<Paginacion pagina={1} hasNext={false} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("en la primera página solo ofrece Siguiente", () => {
    render(<Paginacion pagina={1} hasNext />);

    expect(screen.queryByRole("link", { name: /anterior/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /siguiente/i })).toHaveAttribute("href", "/?page=2");
  });

  it("en una página intermedia ofrece Anterior y Siguiente", () => {
    render(<Paginacion pagina={3} hasNext />);

    expect(screen.getByRole("link", { name: /anterior/i })).toHaveAttribute("href", "/?page=2");
    expect(screen.getByRole("link", { name: /siguiente/i })).toHaveAttribute("href", "/?page=4");
  });

  it("volver a la página 1 no deja ?page= en la dirección", () => {
    render(<Paginacion pagina={2} hasNext={false} />);

    expect(screen.getByRole("link", { name: /anterior/i })).toHaveAttribute("href", "/");
    expect(screen.queryByRole("link", { name: /siguiente/i })).not.toBeInTheDocument();
  });

  it("conserva los filtros en los enlaces", () => {
    render(<Paginacion pagina={1} hasNext filtros={{ category: "nodejs", search: "" }} />);

    expect(screen.getByRole("link", { name: /siguiente/i })).toHaveAttribute(
      "href",
      "/?category=nodejs&page=2"
    );
  });

  it("usa la ruta base indicada, como el panel", () => {
    render(<Paginacion pagina={2} hasNext base="/panel" />);

    expect(screen.getByRole("link", { name: /anterior/i })).toHaveAttribute("href", "/panel");
    expect(screen.getByRole("link", { name: /siguiente/i })).toHaveAttribute("href", "/panel?page=3");
  });

  it("muestra el total de páginas cuando se conoce", () => {
    render(<Paginacion pagina={2} hasNext totalPaginas={5} />);

    expect(screen.getByText("Página 2 de 5")).toBeInTheDocument();
  });

  it("sin total solo muestra el número de página", () => {
    render(<Paginacion pagina={2} hasNext />);

    expect(screen.getByText("Página 2")).toBeInTheDocument();
  });
});