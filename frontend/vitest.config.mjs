import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const raiz = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  // Los archivos .js de este proyecto contienen JSX (convención de create-next-app)
  oxc: {
    include: /\.(js|jsx|ts|tsx)$/,
    lang: "jsx",
  },
  resolve: {
    // Mismo alias que jsconfig.json: "@/lib/api" -> "src/lib/api"
    alias: { "@": path.join(raiz, "src") },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.js"],
    include: ["tests/**/*.test.{js,jsx}"],
    // Variables que leen los módulos al cargarse
    env: {
      API_URL: "http://api.test",
      NEXT_PUBLIC_API_URL: "http://api.test",
    },
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: ["src/**/*.js"],
      reportsDirectory: "coverage",
    },
  },
});