import client from "prom-client";

export const registro = new client.Registry();
registro.setDefaultLabels({ app: "blog-backend" });

// Memoria, CPU, event loop, etc. del proceso de Node
client.collectDefaultMetrics({ register: registro });

const peticiones = new client.Counter({
  name: "http_requests_total",
  help: "Total de peticiones HTTP recibidas",
  labelNames: ["method", "route", "status_code"],
  registers: [registro],
});

const duracion = new client.Histogram({
  name: "http_request_duration_seconds",
  help: "Duración de las peticiones HTTP en segundos",
  labelNames: ["method", "route", "status_code"],
  buckets: [0.01, 0.05, 0.1, 0.3, 0.5, 1, 2, 5],
  registers: [registro],
});

// Mide cada petición. Usa la ruta definida (/posts/:id) y no la URL real
// (/posts/15), para que las métricas no se multipliquen sin control.
export function metricsMiddleware(req, res, next) {
  if (req.path === "/metrics") return next();

  const terminar = duracion.startTimer();
  res.on("finish", () => {
    const ruta = req.route ? `${req.baseUrl}${req.route.path}` : "no_route";
    const etiquetas = {
      method: req.method,
      route: ruta,
      status_code: res.statusCode,
    };
    peticiones.inc(etiquetas);
    terminar(etiquetas);
  });
  next();
}

export async function metricsHandler(_req, res) {
  res.set("Content-Type", registro.contentType);
  res.end(await registro.metrics());
}