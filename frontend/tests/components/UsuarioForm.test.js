import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import UsuarioForm from "@/components/UsuarioForm";

const inicial = {
  name: "Ana Pérez",
  email: "ana@example.com",
  role: "editor",
  descripcion: "Escribe sobre redes",
  urlfacebook: "https://facebook.com/ana",
  urlinstagram: "",
  urlyoutube: "",
};

function dibujar(props = {}) {
  return render(
    <UsuarioForm
      accion={vi.fn()}
      inicial={inicial}
      contrasenaObligatoria={false}
      esPropio={false}
      textoBoton="Guardar cambios"
      volverA="/panel/usuarios"
      {...props}
    />,
  );
}

describe("UsuarioForm", () => {
  it("muestra los valores iniciales", () => {
    dibujar();

    expect(screen.getByLabelText("Nombre")).toHaveValue("Ana Pérez");
    expect(screen.getByLabelText("Correo electrónico")).toHaveValue("ana@example.com");
    expect(screen.getByLabelText(/^Rol/)).toHaveValue("editor");
    expect(screen.getByLabelText("Descripción")).toHaveValue("Escribe sobre redes");
    expect(screen.getByLabelText(/Facebook/)).toHaveValue("https://facebook.com/ana");
  });

  it("al crear la contraseña es obligatoria", () => {
    dibujar({ contrasenaObligatoria: true });

    expect(screen.getByLabelText(/^Contraseña/)).toBeRequired();
  });

  it("al editar la contraseña es opcional y se avisa que se conserva la actual", () => {
    dibujar();

    expect(screen.getByLabelText(/Nueva contraseña/)).not.toBeRequired();
    expect(screen.getByText(/conservar la actual/)).toBeInTheDocument();
  });

  it("nunca rellena la contraseña", () => {
    dibujar();

    expect(screen.getByLabelText(/Nueva contraseña/)).toHaveValue("");
  });

  it("ofrece los tres roles", () => {
    dibujar();

    const opciones = screen.getAllByRole("option").map((o) => o.textContent);

    expect(opciones).toEqual(["Administrador", "Editor", "Lector"]);
  });

  it("en la propia cuenta el rol queda bloqueado pero se sigue enviando", () => {
    const { container } = dibujar({ esPropio: true, inicial: { ...inicial, role: "admin" } });

    expect(screen.getByRole("combobox", { name: "Rol" })).toBeDisabled();
    expect(container.querySelector('input[type="hidden"][name="role"]')).toHaveValue("admin");
    expect(screen.getByText("No puedes cambiar tu propio rol.")).toBeInTheDocument();
  });

  it("en otra cuenta el rol se puede cambiar", () => {
    const { container } = dibujar();

    expect(screen.getByLabelText(/^Rol/)).toBeEnabled();
    expect(container.querySelector('input[type="hidden"][name="role"]')).toBeNull();
  });

  it("muestra el texto del botón y el enlace para cancelar", () => {
    dibujar();

    expect(screen.getByRole("button", { name: "Guardar cambios" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Cancelar" })).toHaveAttribute(
      "href",
      "/panel/usuarios",
    );
  });
});