import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";
import prisma from "./config/prisma.js";

import authRoutes from "./modules/auth/auth.routes.js";
import usersRoutes from "./modules/users/users.routes.js";
import categoriesRoutes from "./modules/categories/categories.routes.js";
import tagsRoutes from "./modules/tags/tags.routes.js";
import postsRoutes from "./modules/posts/posts.routes.js";
import mediaRoutes from "./modules/media/media.routes.js";
import commentsRoutes from "./modules/comments/comments.routes.js";
import { UPLOADS_DIR } from "./config/uploads.js";
import { metricsHandler, metricsMiddleware } from "./config/metrics.js";

const app = express();
// Métricas para Prometheus (antes de los límites de peticiones y las rutas)
app.use(metricsMiddleware);
app.get("/metrics", metricsHandler);

// ── DOCUMENTACIÓN ─────────────────────────────────────────────────
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ── SEGURIDAD ─────────────────────────────────────────────────────
app.use(helmet());
// No anunciar que el servidor usa Express (Sonar S5689)
app.disable("x-powered-by");
app.use(
  cors({
    origin: [process.env.CORS_ORIGIN || "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Límite general por IP. El frontend (Next) llama a la API desde un solo servidor,
// así que todas las visitas comparten IP: el límite debe ser holgado.
const limiteGeneral = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.RATE_LIMIT_GENERAL) || 1000,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Demasiadas solicitudes. Intenta más tarde.",
    errors: null,
  },
});

// Límite estricto para login y registro: frena la fuerza bruta.
// Solo cuentan los intentos fallidos (respuestas 4xx/5xx).
const limiteAuth = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  skip: () => process.env.NODE_ENV === "test",
  message: {
    success: false,
    message: "Demasiados intentos. Intenta de nuevo en unos minutos.",
    errors: null,
  },
});

app.use(limiteGeneral);
app.use("/auth/login", limiteAuth);
app.use("/auth/register", limiteAuth);

// ── LOGGING ───────────────────────────────────────────────────────
if (process.env.NODE_ENV !== "test") {
  app.use(morgan("combined"));
}

// ── BODY ──────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── SALUD ─────────────────────────────────────────────────────────
app.get("/api/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "ok", database: "connected" });
  } catch (error) {
    res.status(503).json({ status: "error", database: "disconnected" });
  }
});

app.use(
  "/uploads",
  (req, res, next) => {
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static(UPLOADS_DIR)
);

// ── RUTAS ─────────────────────────────────────────────────────────
app.use("/auth", authRoutes); // POST /auth/login, /auth/register, /auth/logout
app.use("/users", usersRoutes); // GET, POST, PUT, DELETE /users, GET /users/me
app.use("/categories", categoriesRoutes); // GET, POST, PUT, DELETE /categories
app.use("/tags", tagsRoutes); // GET, POST, PUT, DELETE /tags
app.use("/posts", postsRoutes); // GET, POST, PUT, DELETE /posts
app.use("/media", mediaRoutes); // GET, POST, DELETE /media
app.use("/", commentsRoutes); // GET, POST /posts/:postId/comments · DELETE /comments/:id

// ── INICIO DEL SERVIDOR ───────────────────────────────────────────
const port = process.env.PORT || 3001;

if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => console.log(`API Blog Platform iniciada en el puerto: ${port}`));
}

export default app;