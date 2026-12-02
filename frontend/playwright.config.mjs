import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // Carpeta aparte de "tests" para que Vitest no las toque
  testDir: "./e2e",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  // Una a la vez: cada usuario solo puede tener una sesión activa
  workers: 1,
  fullyParallel: false,
  retries: 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Enciende el frontend si no está corriendo; si ya lo está, lo reutiliza
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120_000,
  },
});