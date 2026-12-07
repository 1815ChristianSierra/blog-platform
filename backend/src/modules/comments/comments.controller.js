import Joi from "joi";
import prisma from "../../config/prisma.js";
import { success, error } from "../../utils/response.js";
import { parseId } from "../../utils/id.js";

// ── VALIDACIONES ──────────────────────────────────────────────────

const esquemaComentario = Joi.object({
  content: Joi.string().trim().min(1).max(1000).required().messages({
    "string.base": "El comentario debe ser texto.",
    "string.empty": "El comentario es obligatorio.",
    "string.min": "El comentario es obligatorio.",
    "string.max": "El comentario no puede superar 1000 caracteres.",
    "any.required": "El comentario es obligatorio.",
  }),
});

const esquemaListado = Joi.object({
  page: Joi.number().integer().min(1).default(1).messages({
    "number.base": "La página debe ser un número.",
    "number.integer": "La página debe ser un número entero.",
    "number.min": "La página debe ser mayor o igual a 1.",
  }),
  limit: Joi.number().integer().min(1).max(50).default(20).messages({
    "number.base": "El límite debe ser un número.",
    "number.integer": "El límite debe ser un número entero.",
    "number.min": "El límite debe ser mayor o igual a 1.",
    "number.max": "El límite no puede superar 50.",
  }),
});

// ── AUXILIARES ────────────────────────────────────────────────────

// Solo se comenta y se lee en artículos publicados
async function buscarPostPublicado(postId) {
  return prisma.post.findFirst({
    where: { id: postId, status: "published" },
    select: { id: true },
  });
}

// Quién puede eliminar un comentario: su autor, un admin o el dueño del artículo
function puedeEliminar(usuario, comentario) {
  return (
    usuario.rol === "admin" ||
    comentario.userId === usuario.id ||
    comentario.post.userId === usuario.id
  );
}

// ── GET (público) ─────────────────────────────────────────────────
// Los más recientes primero. Una lista vacía es normal y responde 200:
// el 404 queda para cuando el artículo no existe o no está publicado.
export async function getComments(req, res) {
  const postId = parseId(req.params.postId);
  if (!postId) return error(res, "El id debe ser un número entero positivo.", 400);

  const { error: joiError, value } = esquemaListado.validate(req.query, {
    abortEarly: false,
    allowUnknown: true,
  });
  if (joiError) {
    return error(res, "Parámetros inválidos.", 400, joiError.details.map((e) => e.message));
  }

  const { page, limit } = value;

  try {
    const post = await buscarPostPublicado(postId);
    if (!post) return error(res, "Artículo no encontrado.", 404);

    const where = { postId };
    const [total, comentarios] = await Promise.all([
      prisma.comment.count({ where }),
      prisma.comment.findMany({
        where,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (page - 1) * limit,
        take: limit,
        // Del autor solo se muestra el nombre: nunca su correo
        select: {
          id: true,
          content: true,
          createdAt: true,
          user: { select: { id: true, name: true } },
        },
      }),
    ]);

    const items = comentarios.map(({ user, ...resto }) => ({ ...resto, author: user }));

    return success(res, "Comentarios obtenidos correctamente.", {
      items,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getComments:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── INSERT (cualquier usuario con sesión) ─────────────────────────
export async function insertComment(req, res) {
  const postId = parseId(req.params.postId);
  if (!postId) return error(res, "El id debe ser un número entero positivo.", 400);

  const { error: joiError, value } = esquemaComentario.validate(req.body ?? {}, {
    abortEarly: false,
  });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  try {
    const post = await buscarPostPublicado(postId);
    if (!post) return error(res, "Artículo no encontrado.", 404);

    const comentario = await prisma.comment.create({
      data: { postId, userId: req.user.id, content: value.content },
    });

    return success(res, "Comentario publicado correctamente.", { id: comentario.id }, 201);
  } catch (err) {
    // P2003: el usuario del token ya no existe
    if (err.code === "P2003") return error(res, "Usuario no encontrado.", 404);

    console.error(`[${new Date().toISOString()}] ERROR insertComment:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── DELETE ────────────────────────────────────────────────────────
export async function deleteComment(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  try {
    const comentario = await prisma.comment.findUnique({
      where: { id },
      select: { id: true, userId: true, post: { select: { userId: true } } },
    });
    if (!comentario) return error(res, "Comentario no encontrado.", 404);

    if (!puedeEliminar(req.user, comentario))
      return error(res, "No tienes permiso para eliminar este comentario.", 403);

    await prisma.comment.delete({ where: { id } });

    return success(res, "Comentario eliminado correctamente.");
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR deleteComment:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}