import { expect, test } from "@playwright/test";
import { ADMIN, EDITOR, LECTOR, cerrarSesion, iniciarSesion } from "./ayudas";

// Categorías y etiquetas se administran igual: se prueban las dos con el mismo recorrido
const CATALOGOS = [
  { ruta: "categorias", titulo: "Categorías", nombre: "E2E categoria", nuevo: "Nueva categoría" },
  { ruta: "etiquetas", titulo: "Etiquetas", nombre: "E2E etiqueta", nuevo: "Nueva etiqueta" },
];

for (const { ruta, titulo, nombre, nuevo } of CATALOGOS) {
  test(`el admin crea, edita y elimina en ${titulo.toLowerCase()}`, async ({ page }) => {
    const original = `${nombre} ${Date.now()}`;
    const editado = `${original} editado`;
    const botonGuardar = page.locator('form:has([name="name"]) button[type="submit"]');

    await iniciarSesion(page, ADMIN);
    try {
      // Crear: se llega desde el panel
      await page.goto("/panel");
      await page.getByRole("link", { name: titulo, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`/panel/${ruta}$`));
      await page.getByRole("link", { name: nuevo }).click();
      await page.locator('[name="name"]').fill(original);
      await botonGuardar.click();

      await expect(page).toHaveURL(new RegExp(`/panel/${ruta}`));
      await expect(page.getByRole("status")).toContainText("creada correctamente");
      const fila = page.getByRole("row", { name: new RegExp(original) });
      await expect(fila).toBeVisible();

      // Editar
      await fila.getByRole("link", { name: "Editar" }).click();
      await expect(page.locator('[name="name"]')).toHaveValue(original);
      await page.locator('[name="name"]').fill(editado);
      await botonGuardar.click();

      await expect(page.getByRole("status")).toContainText("actualizada correctamente");
      const filaEditada = page.getByRole("row", { name: new RegExp(editado) });
      await expect(filaEditada).toBeVisible();

      // Eliminar: primero se cancela y sigue ahí
      const botonEliminar = filaEditada.getByRole("button", { name: "Eliminar", exact: true });
      const dialogo = page.getByRole("dialog");
      await botonEliminar.click();
      await expect(dialogo).toContainText(editado);
      await dialogo.getByRole("button", { name: "Cancelar" }).click();
      await expect(filaEditada).toBeVisible();

      // Eliminar: ahora se confirma
      await botonEliminar.click();
      await dialogo.getByRole("button", { name: "Sí, eliminar" }).click();
      await expect(page.getByRole("status")).toContainText("eliminada correctamente");
      await expect(page.getByRole("row", { name: new RegExp(editado) })).toHaveCount(0);
    } finally {
      await cerrarSesion(page);
    }
  });

  test(`un editor ve ${titulo.toLowerCase()} pero no puede eliminarlas`, async ({ page }) => {
    await iniciarSesion(page, EDITOR);
    try {
      await page.goto(`/panel/${ruta}`);

      await expect(page.getByRole("heading", { name: titulo })).toBeVisible();
      await expect(page.getByRole("link", { name: "Editar" }).first()).toBeVisible();
      await expect(page.getByRole("button", { name: "Eliminar" })).toHaveCount(0);
    } finally {
      await cerrarSesion(page);
    }
  });
}

test("un lector no puede entrar a la gestión de categorías ni de etiquetas", async ({ page }) => {
  await iniciarSesion(page, LECTOR);
  try {
    await page.goto("/panel/categorias");
    await expect(page).not.toHaveURL(/\/panel/);

    await page.goto("/panel/etiquetas");
    await expect(page).not.toHaveURL(/\/panel/);
  } finally {
    await cerrarSesion(page);
  }
});