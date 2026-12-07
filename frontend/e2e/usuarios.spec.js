import { expect, test } from "@playwright/test";
import { ADMIN, EDITOR, LECTOR, cerrarSesion, iniciarSesion } from "./ayudas";

test("el admin crea, edita y elimina un usuario", async ({ page }) => {
  const marca = Date.now();
  const correo = `e2e.usuario.${marca}@example.com`;
  const nombre = `E2E usuario ${marca}`;
  const editado = `${nombre} editado`;
  const botonGuardar = page.locator('form:has([name="email"]) button[type="submit"]');

  await iniciarSesion(page, ADMIN);
  try {
    // Crear: se llega desde el panel
    await page.goto("/panel");
    await page.getByRole("link", { name: "Usuarios", exact: true }).click();
    await expect(page).toHaveURL(/\/panel\/usuarios$/);
    await page.getByRole("link", { name: "Nuevo usuario" }).click();
    await page.locator('[name="name"]').fill(nombre);
    await page.locator('[name="email"]').fill(correo);
    await page.locator('[name="password"]').fill("Password123!");
    await page.locator('[name="role"]').selectOption("editor");
    await botonGuardar.click();

    await expect(page).toHaveURL(/\/panel\/usuarios/);
    await expect(page.getByRole("status")).toContainText("creado correctamente");
    const fila = page.getByRole("row", { name: new RegExp(correo) });
    await expect(fila).toBeVisible();
    await expect(fila).toContainText("Editor");

    // Editar: sin tocar la contraseña
    await fila.getByRole("link", { name: "Editar" }).click();
    await expect(page.locator('[name="name"]')).toHaveValue(nombre);
    await expect(page.locator('[name="password"]')).toHaveValue("");
    await page.locator('[name="name"]').fill(editado);
    await page.locator('[name="role"]').selectOption("user");
    await botonGuardar.click();

    await expect(page.getByRole("status")).toContainText("actualizado correctamente");
    const filaEditada = page.getByRole("row", { name: new RegExp(correo) });
    await expect(filaEditada).toContainText(editado);
    await expect(filaEditada).toContainText("Lector");

    // Eliminar: primero se cancela y sigue ahí
    const botonEliminar = filaEditada.getByRole("button", { name: "Eliminar", exact: true });
    const dialogo = page.getByRole("dialog");
    await botonEliminar.click();
    await expect(dialogo).toContainText(correo);
    await dialogo.getByRole("button", { name: "Cancelar" }).click();
    await expect(filaEditada).toBeVisible();

    // Eliminar: ahora se confirma
    await botonEliminar.click();
    await dialogo.getByRole("button", { name: "Sí, eliminar" }).click();
    await expect(page.getByRole("status")).toContainText("eliminado correctamente");
    await expect(page.getByRole("row", { name: new RegExp(correo) })).toHaveCount(0);
  } finally {
    await cerrarSesion(page);
  }
});

test("el admin no puede eliminar ni cambiar el rol de su propia cuenta", async ({ page }) => {
  await iniciarSesion(page, ADMIN);
  try {
    await page.goto("/panel/usuarios");

    const propia = page.getByRole("row", { name: new RegExp(ADMIN.email) });
    await expect(propia).toContainText("(tú)");
    await expect(propia.getByRole("button", { name: "Eliminar" })).toHaveCount(0);

    await propia.getByRole("link", { name: "Editar" }).click();
    await expect(page.getByRole("combobox", { name: "Rol" })).toBeDisabled();
  } finally {
    await cerrarSesion(page);
  }
});

test("el formulario muestra el error cuando el correo ya existe", async ({ page }) => {
  await iniciarSesion(page, ADMIN);
  try {
    await page.goto("/panel/usuarios/nuevo");
    await page.locator('[name="name"]').fill("Repetido");
    await page.locator('[name="email"]').fill(EDITOR.email);
    await page.locator('[name="password"]').fill("Password123!");
    await page.locator('form:has([name="email"]) button[type="submit"]').click();

    // Dentro del formulario: Next también tiene un "alert" propio para anunciar rutas
    await expect(page.locator('form [role="alert"]')).toContainText(
      "Ya existe un usuario con ese email",
    );
    // Se conserva lo que se escribió
    await expect(page.locator('[name="name"]')).toHaveValue("Repetido");
  } finally {
    await cerrarSesion(page);
  }
});

test("un editor no ve ni puede entrar a la gestión de usuarios", async ({ page }) => {
  await iniciarSesion(page, EDITOR);
  try {
    await page.goto("/panel");
    await expect(page.getByRole("link", { name: "Categorías", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Usuarios", exact: true })).toHaveCount(0);

    await page.goto("/panel/usuarios");
    await expect(page).not.toHaveURL(/\/panel/);
  } finally {
    await cerrarSesion(page);
  }
});

test("un lector no puede entrar a la gestión de usuarios", async ({ page }) => {
  await iniciarSesion(page, LECTOR);
  try {
    await page.goto("/panel/usuarios");
    await expect(page).not.toHaveURL(/\/panel/);
  } finally {
    await cerrarSesion(page);
  }
});