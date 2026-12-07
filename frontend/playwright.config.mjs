import { defineConfig, devices } from "@playwright/test";

// Con E2E_BASE_URL (Jenkins contra staging) se prueba ese servidor ya levantado.
// Sin ella se usa el frontend local y se enciende solo.
const urlExterna = process.env.E2E_BASE_URL;

export default defineConfig({
  // Carpeta aparte de "tests" para que Vitest no las toque
  testDir: "./e2e",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  // Una a la vez: cada usuario solo puede tener una sesión activa
  workers: 1,
  fullyParallel: false,
  retries: 0,
  reporter: [
    ["list"],
    ["html", { open: "never" }],
    // En CI también se escribe un JUnit para verlo dentro de Jenkins
    ...(process.env.CI ? [["junit", { outputFile: "reports/e2e-junit.xml" }]] : []),
  ],
  use: {
    baseURL: urlExterna ?? "http://localhost:3000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: urlExterna
    ? undefined
    : {
        command: "npm run dev",
        url: "http://localhost:3000",
        reuseExistingServer: true,
        timeout: 120_000,
      },
});