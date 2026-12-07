import { expect } from "@playwright/test";

export const ADMIN = { email: "anderson@example.com", password: "Password123!" };
export const LECTOR = { email: "lector.e2e@example.com", password: "Password123!" };
export const EDITOR = { email: "ashleigh.batz@example.net", password: "Password123!" };

export async function iniciarSesion(page, { email, password }) {
  await page.goto("/login");
  await page.locator('[name="email"]').fill(email);
  await page.locator('[name="password"]').fill(password);
  await page.locator('form:has([name="email"]) button[type="submit"]').click();
  await page.waitForURL((url) => !url.pathname.startsWith("/login"));
}

// Libera la sesión del usuario en el backend (solo permite una por usuario)
export async function cerrarSesion(page) {
  await page.goto("/");
  await page.getByRole("button", { name: /cerrar sesi/i }).click();
  await expect(page.getByRole("link", { name: /iniciar sesi|entrar|login/i }).first()).toBeVisible();
}