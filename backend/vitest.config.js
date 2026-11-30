import { defineConfig } from "vitest/config";
import { TEST_ENV } from "./tests/setup/test-env.js";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
    env: TEST_ENV,
    globalSetup: ["./tests/setup/global-setup.js"],
    // Los archivos comparten una sola base de datos: se ejecutan uno tras otro
    fileParallelism: false,
    testTimeout: 15000,
    hookTimeout: 30000,
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: ["src/**/*.js"],
      reportsDirectory: "coverage",
    },
  },
});