import Joi from "joi";
import prisma from "../../config/prisma.js";
import { success, error } from "../../utils/response.js";
import { parseId } from "../../utils/id.js";
import { slugify } from "../../utils/slug.js";

// ── VALIDACIONES ──────────────────────────────────────────────────

// Sirve para crear y para actualizar
const esquemaCategoria = Joi.object({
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
  description: Joi.string().allow("", null).optional().messages({
    "string.base": "La descripción debe ser texto.",
  }),
});

// ── GET ALL ───────────────────────────────────────────────────────
export async function getCategories(req, res) {
  try {
    const categorias = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });

    if (categorias.length === 0)
      return error(res, "No se encontraron categorías.", 404);

    return success(res, "Categorías obtenidas correctamente.", categorias);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getCategories:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── GET BY ID ─────────────────────────────────────────────────────
export async function getCategoryById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  try {
    const categoria = await prisma.category.findUnique({ where: { id } });

    if (!categoria) return error(res, "Categoría no encontrada.", 404);

    return success(res, "Categoría obtenida correctamente.", categoria);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getCategoryById:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── INSERT ────────────────────────────────────────────────────────
export async function insertCategory(req, res) {
  // 1. Validar
  const { error: joiError, value } = esquemaCategoria.validate(req.body ?? {}, {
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
    const categoria = await prisma.category.create({
      data: {
        name: value.name,
        slug,
        description: value.description || null,
      },
    });

    return success(res, "Categoría creada correctamente.", { id: categoria.id }, 201);
  } catch (err) {
    if (err.code === "P2002")
      return error(res, "Ya existe una categoría con ese slug.", 409);

    console.error(`[${new Date().toISOString()}] ERROR insertCategory:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── UPDATE ────────────────────────────────────────────────────────
export async function updateCategory(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  // 1. Validar
  const { error: joiError, value } = esquemaCategoria.validate(req.body ?? {}, {
    abortEarly: false,
  });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  try {
    // 2. Verificar que la categoría existe
    const anterior = await prisma.category.findUnique({ where: { id } });
    if (!anterior) return error(res, "Categoría no encontrada.", 404);

    // 3. Actualizar — si no mandaron slug, se conserva el actual
    await prisma.category.update({
      where: { id },
      data: {
        name: value.name,
        slug: value.slug ?? anterior.slug,
        description: value.description || null,
      },
    });

    return success(res, "Categoría actualizada correctamente.");
  } catch (err) {
    if (err.code === "P2002")
      return error(res, "Ya existe una categoría con ese slug.", 409);

    console.error(`[${new Date().toISOString()}] ERROR updateCategory:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── DELETE ────────────────────────────────────────────────────────
// Los posts no se borran: solo se elimina su vínculo con la categoría (post_categories)
export async function deleteCategory(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  try {
    const categoria = await prisma.category.findUnique({ where: { id } });
    if (!categoria) return error(res, "Categoría no encontrada.", 404);

    await prisma.category.delete({ where: { id } });

    return success(res, "Categoría eliminada correctamente.");
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR deleteCategory:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}