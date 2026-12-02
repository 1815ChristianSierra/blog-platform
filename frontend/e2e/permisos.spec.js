import { expect, test } from "@playwright/test";
import { LECTOR, cerrarSesion, iniciarSesion } from "./ayudas";

test("un lector no puede entrar al panel", async ({ page }) => {
  await iniciarSesion(page, LECTOR);
  try {
    await page.goto("/panel");

    await expect(page).not.toHaveURL(/\/panel(\?|$)/);
  } finally {
    await cerrarSesion(page);
  }
});