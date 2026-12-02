import { EventEmitter } from "node:events";
import { describe, expect, it, vi } from "vitest";
import {
  metricsHandler,
  metricsMiddleware,
  registro,
} from "../../src/config/metrics.js";

// Simula una petición que termina con el código indicado
function simular(req, statusCode) {
  const res = new EventEmitter();
  res.statusCode = statusCode;
  const next = vi.fn();
  metricsMiddleware(req, res, next);
  res.emit("finish");
  return { res, next };
}

const lineaDe = (texto, nombre, ruta) =>
  texto
    .split("\n")
    .find((l) => l.startsWith(`${nombre}{`) && l.includes(`route="${ruta}"`));

describe("metricsMiddleware", () => {
  it("cuenta la petición con la ruta definida, no con la URL real", async () => {
    const { next } = simular(
      { method: "GET", path: "/posts/15", baseUrl: "/posts", route: { path: "/:id" } },
      200
    );

    const texto = await registro.metrics();
    const linea = lineaDe(texto, "http_requests_total", "/posts/:id");

    expect(next).toHaveBeenCalled();
    expect(linea).toContain('method="GET"');
    expect(linea).toContain('status_code="200"');
    expect(linea.endsWith(" 1")).toBe(true);
  });

  it("agrupa en no_route las URLs que no existen", async () => {
    simular({ method: "GET", path: "/cualquier-cosa", baseUrl: "" }, 404);

    const texto = await registro.metrics();
    const linea = lineaDe(texto, "http_requests_total", "no_route");

    expect(linea).toContain('status_code="404"');
  });

  it("no mide las peticiones a /metrics", () => {
    const res = new EventEmitter();
    const next = vi.fn();

    metricsMiddleware({ method: "GET", path: "/metrics", baseUrl: "" }, res, next);

    expect(next).toHaveBeenCalled();
    expect(res.listenerCount("finish")).toBe(0);
  });
});

describe("metricsHandler", () => {
  it("responde en formato Prometheus con métricas del proceso y de HTTP", async () => {
    const res = { set: vi.fn(), end: vi.fn() };

    await metricsHandler({}, res);

    expect(res.set).toHaveBeenCalledWith("Content-Type", registro.contentType);
    const cuerpo = res.end.mock.calls[0][0];
    expect(cuerpo).toContain("process_cpu_user_seconds_total");
    expect(cuerpo).toContain("http_request_duration_seconds");
    expect(cuerpo).toContain('app="blog-backend"');
  });
});