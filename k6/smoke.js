import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:3001";

export const options = {
  vus: 1,
  duration: "30s",
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<500"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  const salud = http.get(`${BASE_URL}/api/health`);
  check(salud, {
    "health responde 200": (r) => r.status === 200,
    "base de datos conectada": (r) => r.json("database") === "connected",
  });

  const posts = http.get(`${BASE_URL}/posts?page=1&limit=9`);
  check(posts, { "posts responde 200": (r) => r.status === 200 });

  const categorias = http.get(`${BASE_URL}/categories`);
  check(categorias, { "categorías responde 200": (r) => r.status === 200 });

  const etiquetas = http.get(`${BASE_URL}/tags`);
  check(etiquetas, { "etiquetas responde 200": (r) => r.status === 200 });

  sleep(1);
}