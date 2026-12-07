import { expect, test } from "@playwright/test";
import { ADMIN, LECTOR, cerrarSesion, iniciarSesion } from "./ayudas";

// Abre el primer artículo de la portada y devuelve su dirección
async function abrirPrimerArticulo(page) {
  await page.goto("/");
  await page.locator('a[href^="/posts/"]').first().click();
  await expect(page).toHaveURL(/\/posts\/.+/);
  return page.url();
}

// Escribe y publica un comentario en el artículo que está abierto
async function publicar(page, texto) {
  await page.locator('[name="content"]').fill(texto);
  await page.locator('form:has([name="content"]) button[type="submit"]').click();
}

// Elimina un comentario desde su diálogo de confirmación
async function eliminar(page, comentario) {
  const dialogo = page.getByRole("dialog");
  await comentario.getByRole("button", { name: "Eliminar", exact: true }).click();
  await dialogo.getByRole("button", { name: "Sí, eliminar" }).click();
}

test("un visitante ve los comentarios pero para comentar debe iniciar sesión", async ({ page }) => {
  await abrirPrimerArticulo(page);

  await expect(page.getByRole("heading", { name: /Comentarios/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "inicia sesión" })).toBeVisible();
  await expect(page.locator('[name="content"]')).toHaveCount(0);
});

test("un lector comenta y elimina su propio comentario", async ({ page }) => {
  const texto = `E2E comentario ${Date.now()}`;

  await iniciarSesion(page, LECTOR);
  try {
    await abrirPrimerArticulo(page);
    await publicar(page, texto);

    await expect(page.getByRole("status")).toContainText("Comentario publicado");
    const comentario = page.getByRole("listitem").filter({ hasText: texto });
    await expect(comentario).toBeVisible();

    // Eliminar: primero se cancela y sigue ahí
    const dialogo = page.getByRole("dialog");
    await comentario.getByRole("button", { name: "Eliminar", exact: true }).click();
    await expect(dialogo).toContainText("¿Eliminar este comentario?");
    await dialogo.getByRole("button", { name: "Cancelar" }).click();
    await expect(comentario).toBeVisible();

    // Eliminar: ahora se confirma
    await eliminar(page, comentario);
    await expect(page.getByRole("status")).toContainText("Comentario eliminado");
    await expect(page.getByRole("listitem").filter({ hasText: texto })).toHaveCount(0);
  } finally {
    await cerrarSesion(page);
  }
});

test("un comentario con solo espacios se rechaza y se avisa", async ({ page }) => {
  await iniciarSesion(page, LECTOR);
  try {
    await abrirPrimerArticulo(page);
    await publicar(page, "     ");

    // Dentro del formulario: Next también tiene un "alert" propio para anunciar rutas
    await expect(page.locator('form [role="alert"]')).toContainText("El comentario es obligatorio");
  } finally {
    await cerrarSesion(page);
  }
});

test("un admin puede moderar: elimina el comentario de un lector", async ({ page }) => {
  const texto = `E2E moderacion ${Date.now()}`;
  let articulo;

  await iniciarSesion(page, LECTOR);
  try {
    articulo = await abrirPrimerArticulo(page);
    await publicar(page, texto);
    await expect(page.getByRole("listitem").filter({ hasText: texto })).toBeVisible();
  } finally {
    await cerrarSesion(page);
  }

  await iniciarSesion(page, ADMIN);
  try {
    await page.goto(articulo);
    const comentario = page.getByRole("listitem").filter({ hasText: texto });
    await expect(comentario).toBeVisible();

    await eliminar(page, comentario);
    await expect(page.getByRole("status")).toContainText("Comentario eliminado");
    await expect(page.getByRole("listitem").filter({ hasText: texto })).toHaveCount(0);
  } finally {
    await cerrarSesion(page);
  }
});