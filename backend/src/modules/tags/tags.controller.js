import Joi from "joi";
import prisma from "../../config/prisma.js";
import { success, error } from "../../utils/response.js";
import { parseId } from "../../utils/id.js";
import { slugify } from "../../utils/slug.js";

// ── VALIDACIONES ──────────────────────────────────────────────────

// Sirve para crear y para actualizar
const esquemaEtiqueta = Joi.object({
  name: Joi.string().trim().max(255).required().messages({
    "string.base": "El nombre debe ser texto.",
    "string.empty": "El nombre es obligatorio.",
    "string.max": "El nombre no puede superar 255 caracteres.",
    "any.required": "El nombre es obligatorio.",
  }),
  slug: Joi.string()
    .max(255)
    .pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional()
    .messages({
      "string.base": "El slug debe ser texto.",
      "string.max": "El slug no puede superar 255 caracteres.",
      "string.pattern.base": "El slug solo puede tener minúsculas, números y guiones.",
    }),
});

// ── GET ALL ───────────────────────────────────────────────────────
export async function getTags(req, res) {
  try {
    const etiquetas = await prisma.tag.findMany({
      orderBy: { name: "asc" },
    });

    if (etiquetas.length === 0)
      return error(res, "No se encontraron etiquetas.", 404);

    return success(res, "Etiquetas obtenidas correctamente.", etiquetas);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getTags:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── GET BY ID ─────────────────────────────────────────────────────
export async function getTagById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  try {
    const etiqueta = await prisma.tag.findUnique({ where: { id } });

    if (!etiqueta) return error(res, "Etiqueta no encontrada.", 404);

    return success(res, "Etiqueta obtenida correctamente.", etiqueta);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getTagById:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── INSERT ────────────────────────────────────────────────────────
export async function insertTag(req, res) {
  // 1. Validar
  const { error: joiError, value } = esquemaEtiqueta.validate(req.body ?? {}, {
    abortEarly: false,
  });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  // 2. Si no mandaron slug, se genera a partir del nombre
  const slug = value.slug ?? slugify(value.name);
  if (!slug) {
    return error(res, "No se pudo generar un slug a partir del nombre.", 400);
  }

  try {
    // 3. Insertar
    const etiqueta = await prisma.tag.create({
      data: { name: value.name, slug },
    });

    return success(res, "Etiqueta creada correctamente.", { id: etiqueta.id }, 201);
  } catch (err) {
    if (err.code === "P2002")
      return error(res, "Ya existe una etiqueta con ese slug.", 409);

    console.error(`[${new Date().toISOString()}] ERROR insertTag:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── UPDATE ────────────────────────────────────────────────────────
export async function updateTag(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  // 1. Validar
  const { error: joiError, value } = esquemaEtiqueta.validate(req.body ?? {}, {
    abortEarly: false,
  });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  try {
    // 2. Verificar que la etiqueta existe
    const anterior = await prisma.tag.findUnique({ where: { id } });
    if (!anterior) return error(res, "Etiqueta no encontrada.", 404);

    // 3. Actualizar — si no mandaron slug, se conserva el actual
    await prisma.tag.update({
      where: { id },
      data: {
        name: value.name,
        slug: value.slug ?? anterior.slug,
      },
    });

    return success(res, "Etiqueta actualizada correctamente.");
  } catch (err) {
    if (err.code === "P2002")
      return error(res, "Ya existe una etiqueta con ese slug.", 409);

    console.error(`[${new Date().toISOString()}] ERROR updateTag:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── DELETE ────────────────────────────────────────────────────────
// Los posts no se borran: solo se elimina su vínculo con la etiqueta (post_tags)
export async function deleteTag(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  try {
    const etiqueta = await prisma.tag.findUnique({ where: { id } });
    if (!etiqueta) return error(res, "Etiqueta no encontrada.", 404);

    await prisma.tag.delete({ where: { id } });

    return success(res, "Etiqueta eliminada correctamente.");
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR deleteTag:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}