import http from "k6/http";
import { check, sleep } from "k6";
import { primerArreglo } from "./lib/ayudas.js";

const BASE_URL = __ENV.BASE_URL || "http://localhost:3001";

export const options = {
  stages: [
    { duration: "30s", target: 20 },
    { duration: "1m", target: 20 },
    { duration: "30s", target: 50 },
    { duration: "1m", target: 50 },
    { duration: "30s", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<500"],
    checks: ["rate>0.99"],
  },
};

export default function () {
  // 1. Portada
  const listado = http.get(`${BASE_URL}/posts?page=1&limit=9`, {
    tags: { name: "GET /posts" },
  });
  check(listado, { "listado responde 200": (r) => r.status === 200 });

  // 2. Abre un artículo al azar de los que vinieron en la portada
  const posts = primerArreglo(listado.json());
  if (posts.length > 0) {
    const post = posts[Math.floor(Math.random() * posts.length)];
    if (post && post.slug) {
      const detalle = http.get(`${BASE_URL}/posts/slug/${post.slug}`, {
        tags: { name: "GET /posts/slug/:slug" },
      });
      check(detalle, { "artículo responde 200": (r) => r.status === 200 });
    }
  }

  // 3. Filtros de la portada
  const categorias = http.get(`${BASE_URL}/categories`, {
    tags: { name: "GET /categories" },
  });
  check(categorias, { "categorías responde 200": (r) => r.status === 200 });

  const etiquetas = http.get(`${BASE_URL}/tags`, { tags: { name: "GET /tags" } });
  check(etiquetas, { "etiquetas responde 200": (r) => r.status === 200 });

  // 4. Búsqueda
  const busqueda = http.get(`${BASE_URL}/posts?search=a&limit=9`, {
    tags: { name: "GET /posts?search" },
  });
  check(busqueda, { "búsqueda responde 200": (r) => r.status === 200 });

  sleep(1);
}