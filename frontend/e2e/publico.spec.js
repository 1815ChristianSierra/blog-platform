import { expect, test } from "@playwright/test";

test("la portada lista artículos y se puede abrir uno", async ({ page }) => {
  await page.goto("/");

  const primero = page.locator('a[href^="/posts/"]').first();
  await expect(primero).toBeVisible();
  await primero.click();

  await expect(page).toHaveURL(/\/posts\/.+/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("un artículo que no existe muestra la página 404", async ({ page }) => {
  const respuesta = await page.goto("/posts/este-articulo-no-existe-e2e");

  expect(respuesta.status()).toBe(404);
});

test("el panel redirige al login si no hay sesión", async ({ page }) => {
  await page.goto("/panel");

  await expect(page).toHaveURL(/\/login/);
});

test("un login con contraseña incorrecta no entra", async ({ page }) => {
  await page.goto("/login");
  await page.locator('[name="email"]').fill("anderson@example.com");
  await page.locator('[name="password"]').fill("clave-incorrecta");
  await page.locator('form:has([name="email"]) button[type="submit"]').click();

  await expect(page).toHaveURL(/\/login/);
  await expect(page.locator('[name="email"]')).toBeVisible();
});