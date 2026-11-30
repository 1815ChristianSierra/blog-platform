import swaggerJsdoc from "swagger-jsdoc";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const rutasDocumentadas = path
  .join(__dirname, "..", "modules", "**", "*.routes.js")
  .replace(/\\/g, "/");

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "API Blog Platform",
      version: "1.0.0",
      description:
        "Documentación de los endpoints de la API del sistema de blogs.",
    },
    servers: [{ url: `http://localhost:${process.env.PORT || 3001}` }],
    tags: [
      {
        name: "Autenticación",
        description: "Inicio de sesión y obtención del token JWT",
      },
      {
        name: "Media",
        description: "Gestión de archivos multimedia",
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },

      // ───────────────────── PARÁMETROS ─────────────────────
      parameters: {
        IdPath: {
          in: "path",
          name: "id",
          required: true,
          schema: { type: "integer", minimum: 1 },
          description: "Identificador del registro",
        },
      },

      // ───────────────────── SCHEMAS ─────────────────────
      schemas: {
        RespuestaError: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string" },
            errors: {
              type: "array",
              nullable: true,
              items: { type: "string" },
            },
          },
        },

        // ── Autenticación ──
        LoginEntrada: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              example: "admin@example.com",
            },
            password: { type: "string", example: "Password123!" },
          },
        },
      },

      // ───────────────────── RESPUESTAS REUTILIZABLES ─────────────────────
      responses: {
        NoAutenticado: {
          description: "Token ausente, inválido o expirado.",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RespuestaError" },
            },
          },
        },
        SinPermiso: {
          description:
            "El rol del usuario no tiene permiso para este endpoint.",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RespuestaError" },
            },
          },
        },
        ErrorServidor: {
          description: "Error interno del servidor.",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RespuestaError" },
              example: {
                success: false,
                message: "Error interno del servidor.",
                errors: null,
              },
            },
          },
        },
      },
    },
  },
  apis: [rutasDocumentadas],
};

export default swaggerJsdoc(options);