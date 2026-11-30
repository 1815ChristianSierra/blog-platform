import { execSync } from "child_process";
import { TEST_ENV } from "./test-env.js";

export default function setup() {
  execSync("npx prisma migrate deploy", {
    stdio: "inherit",
    env: { ...process.env, ...TEST_ENV },
  });
}