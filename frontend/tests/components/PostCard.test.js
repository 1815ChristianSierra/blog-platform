import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import PostCard from "@/components/PostCard";

const base = {
  id: 1,
  title: "Mi primer artículo",
  slug: "mi-primer-articulo",
  summary: "Un resumen corto",
  publishedAt: "2026-11-30T12:00:00.000Z",
  author: { name: "Ana" },
  categories: [{ id: 1, name: "Tecnología" }],
  featuredImage: null,
};

describe("PostCard", () => {
  it("muestra título, resumen, autor y categoría", () => {
    render(<PostCard post={base} />);

    expect(screen.getByRole("heading", { name: "Mi primer artículo" })).toBeInTheDocument();
    expect(screen.getByText("Un resumen corto")).toBeInTheDocument();
    expect(screen.getByText(/Ana/)).toBeInTheDocument();
    expect(screen.getByText("Tecnología")).toBeInTheDocument();
  });

  it("el título enlaza a la página del artículo", () => {
    render(<PostCard post={base} />);

    const enlace = screen.getByRole("link", { name: "Mi primer artículo" });
    expect(enlace).toHaveAttribute("href", "/posts/mi-primer-articulo");
  });

  it("muestra la imagen cuando es una ruta válida del backend", () => {
    const { container } = render(
      <PostCard post={{ ...base, featuredImage: "/uploads/foto.png" }} />
    );

    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "http://api.test/uploads/foto.png"
    );
  });

  it("no muestra imagen con rutas inválidas de los datos de ejemplo", () => {
    const { container } = render(
      <PostCard post={{ ...base, featuredImage: "blog/14.jpg" }} />
    );

    expect(container.querySelector("img")).toBeNull();
  });

  it("funciona sin resumen, autor ni categorías", () => {
    render(<PostCard post={{ id: 2, title: "Solo título", slug: "solo-titulo" }} />);

    expect(screen.getByRole("heading", { name: "Solo título" })).toBeInTheDocument();
  });
});