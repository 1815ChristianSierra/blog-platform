import { expect, test } from "@playwright/test";
import { ADMIN, cerrarSesion, iniciarSesion } from "./ayudas";

test("el admin crea, edita y elimina un artículo", async ({ page }) => {
  const titulo = `E2E articulo ${Date.now()}`;
  const tituloEditado = `${titulo} editado`;
  const botonGuardar = page.locator('form:has([name="title"]) button[type="submit"]');

  // El borrado pide confirmación con confirm(): se acepta
  page.on("dialog", (dialogo) => dialogo.accept());

  await iniciarSesion(page, ADMIN);
  try {
    // Crear
    await page.goto("/panel/nuevo");
    await page.locator('[name="title"]').fill(titulo);
    await page.locator('[name="summary"]').fill("Resumen creado por Playwright");
    await page.locator('[name="content"]').fill("Contenido creado por la prueba de extremo a extremo.");
    await page.locator('[name="status"]').selectOption("published");
    await botonGuardar.click();

    await expect(page).toHaveURL(/\/panel/);
    const fila = page.getByRole("row", { name: new RegExp(titulo) });
    await expect(fila).toBeVisible();

    // Editar
    await fila.getByRole("link", { name: "Editar" }).click();
    await expect(page.locator('[name="title"]')).toHaveValue(titulo);
    await page.locator('[name="title"]').fill(tituloEditado);
    await botonGuardar.click();

    await expect(page).toHaveURL(/\/panel/);
    const filaEditada = page.getByRole("row", { name: new RegExp(tituloEditado) });
    await expect(filaEditada).toBeVisible();

    // Eliminar
    await filaEditada.getByRole("button", { name: "Eliminar" }).click();
    await expect(page.getByRole("row", { name: new RegExp(tituloEditado) })).toHaveCount(0);
  } finally {
    await cerrarSesion(page);
  }
});