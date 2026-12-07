import http from "k6/http";
import { check, sleep } from "k6";

const BASE_URL = __ENV.BASE_URL || "http://localhost:3001";

export const options = {
  stages: [
    { duration: "30s", target: 50 },
    { duration: "1m", target: 100 },
    { duration: "1m", target: 150 },
    { duration: "30s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.05"],
    http_req_duration: ["p(95)<2000"],
  },
};

export default function () {
  const listado = http.get(`${BASE_URL}/posts?page=1&limit=9`, {
    tags: { name: "GET /posts" },
  });
  check(listado, { "listado responde 200": (r) => r.status === 200 });

  const categorias = http.get(`${BASE_URL}/categories`, {
    tags: { name: "GET /categories" },
  });
  check(categorias, { "categorías responde 200": (r) => r.status === 200 });

  sleep(0.3);
}