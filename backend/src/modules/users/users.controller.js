import bcrypt from "bcryptjs";
import Joi from "joi";
import prisma from "../../config/prisma.js";
import { success, error } from "../../utils/response.js";
import { parseId } from "../../utils/id.js";

// ── CAMPOS QUE SE DEVUELVEN ───────────────────────────────────────
// La contraseña nunca sale de la base de datos
const camposUsuario = {
  id: true,
  name: true,
  email: true,
  descripcion: true,
  urlfacebook: true,
  urlinstagram: true,
  urlyoutube: true,
  role: true,
  emailVerifiedAt: true,
  createdAt: true,
  updatedAt: true,
};

// ── VALIDACIONES ──────────────────────────────────────────────────

const urlSocial = (red) =>
  Joi.string()
    .uri()
    .max(255)
    .allow("", null)
    .optional()
    .messages({
      "string.base": `La URL de ${red} debe ser texto.`,
      "string.uri": `La URL de ${red} no es válida.`,
      "string.max": `La URL de ${red} no puede superar 255 caracteres.`,
    });

const camposComunes = {
  name: Joi.string().trim().max(255).required().messages({
    "string.base": "El nombre debe ser texto.",
    "string.empty": "El nombre es obligatorio.",
    "string.max": "El nombre no puede superar 255 caracteres.",
    "any.required": "El nombre es obligatorio.",
  }),
  email: Joi.string().email().max(255).required().messages({
    "string.base": "El email debe ser texto.",
    "string.empty": "El email es obligatorio.",
    "string.email": "El email no tiene un formato válido.",
    "string.max": "El email no puede superar 255 caracteres.",
    "any.required": "El email es obligatorio.",
  }),
  role: Joi.string().valid("admin", "editor", "user").required().messages({
    "string.base": "El rol debe ser texto.",
    "any.only": "El rol solo puede ser 'admin', 'editor' o 'user'.",
    "any.required": "El rol es obligatorio.",
  }),
  descripcion: Joi.string().allow("", null).optional().messages({
    "string.base": "La descripción debe ser texto.",
  }),
  urlfacebook: urlSocial("Facebook"),
  urlinstagram: urlSocial("Instagram"),
  urlyoutube: urlSocial("YouTube"),
};

// Para cuando el admin crea un usuario
const esquemaCrearUsuario = Joi.object({
  ...camposComunes,
  password: Joi.string().min(8).max(255).required().messages({
    "string.base": "La contraseña debe ser texto.",
    "string.empty": "La contraseña es obligatoria.",
    "string.min": "La contraseña debe tener al menos 8 caracteres.",
    "string.max": "La contraseña no puede superar 255 caracteres.",
    "any.required": "La contraseña es obligatoria.",
  }),
});

// Para actualizar — password es opcional porque puede no querer cambiarla
const esquemaActualizarUsuario = Joi.object({
  ...camposComunes,
  password: Joi.string().min(8).max(255).optional().allow("", null).messages({
    "string.base": "La contraseña debe ser texto.",
    "string.min": "La contraseña debe tener al menos 8 caracteres.",
    "string.max": "La contraseña no puede superar 255 caracteres.",
  }),
});

// Si no se envía el campo se conserva el actual; si se envía vacío se guarda null
function elegir(nuevo, anterior) {
  return nuevo === undefined ? anterior : nuevo || null;
}

// ── GET ALL ───────────────────────────────────────────────────────
export async function getUsers(req, res) {
  try {
    const usuarios = await prisma.user.findMany({
      select: camposUsuario,
      orderBy: { id: "asc" },
    });

    if (usuarios.length === 0)
      return error(res, "No se encontraron usuarios.", 404);

    return success(res, "Usuarios obtenidos correctamente.", usuarios);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getUsers:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── GET ME ────────────────────────────────────────────────────────
// Cualquier usuario con sesión puede ver su propio perfil
export async function getMe(req, res) {
  try {
    const usuario = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: camposUsuario,
    });

    if (!usuario) return error(res, "Usuario no encontrado.", 404);

    return success(res, "Perfil obtenido correctamente.", usuario);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getMe:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── GET BY ID ─────────────────────────────────────────────────────
export async function getUserById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  try {
    const usuario = await prisma.user.findUnique({
      where: { id },
      select: camposUsuario,
    });

    if (!usuario) return error(res, "Usuario no encontrado.", 404);

    return success(res, "Usuario obtenido correctamente.", usuario);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getUserById:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── INSERT (admin crea el usuario) ────────────────────────────────
export async function insertUser(req, res) {
  // 1. Validar
  const { error: joiError, value } = esquemaCrearUsuario.validate(req.body ?? {}, {
    abortEarly: false,
  });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  try {
    // 2. Hashear la contraseña antes de guardarla
    // El 12 es el número de rondas — entre más alto, más seguro pero más lento
    const passwordHasheada = await bcrypt.hash(value.password, 12);

    // 3. Insertar — se guarda el hash, nunca la contraseña en texto plano
    const usuario = await prisma.user.create({
      data: {
        name: value.name,
        email: value.email,
        password: passwordHasheada,
        role: value.role,
        descripcion: value.descripcion || null,
        urlfacebook: value.urlfacebook || null,
        urlinstagram: value.urlinstagram || null,
        urlyoutube: value.urlyoutube || null,
      },
    });

    return success(res, "Usuario creado correctamente.", { id: usuario.id }, 201);
  } catch (err) {
    if (err.code === "P2002")
      return error(res, "Ya existe un usuario con ese email.", 409);

    console.error(`[${new Date().toISOString()}] ERROR insertUser:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── UPDATE ────────────────────────────────────────────────────────
// El cambio de rol se aplica cuando el usuario inicia sesión de nuevo (el token trae el rol)
export async function updateUser(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  // 1. Validar
  const { error: joiError, value } = esquemaActualizarUsuario.validate(req.body ?? {}, {
    abortEarly: false,
  });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  try {
    // 2. Verificar que el usuario existe
    const anterior = await prisma.user.findUnique({ where: { id } });
    if (!anterior) return error(res, "Usuario no encontrado.", 404);

    // 3. Un admin no puede quitarse a sí mismo el acceso
    if (id === req.user.id && value.role !== anterior.role)
      return error(res, "No puedes cambiar tu propio rol.", 400);

    // 4. Si mandaron nueva contraseña, hashearla
    // Si no mandaron contraseña, conservar el hash anterior
    let passwordFinal = anterior.password;
    if (value.password && value.password.trim() !== "") {
      passwordFinal = await bcrypt.hash(value.password, 12);
    }

    // 5. Actualizar
    await prisma.user.update({
      where: { id },
      data: {
        name: value.name,
        email: value.email,
        password: passwordFinal,
        role: value.role,
        descripcion: elegir(value.descripcion, anterior.descripcion),
        urlfacebook: elegir(value.urlfacebook, anterior.urlfacebook),
        urlinstagram: elegir(value.urlinstagram, anterior.urlinstagram),
        urlyoutube: elegir(value.urlyoutube, anterior.urlyoutube),
      },
    });

    return success(res, "Usuario actualizado correctamente.");
  } catch (err) {
    if (err.code === "P2002")
      return error(res, "Ya existe un usuario con ese email.", 409);

    console.error(`[${new Date().toISOString()}] ERROR updateUser:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── DELETE ────────────────────────────────────────────────────────
// Un usuario con posts no se puede eliminar: al borrarlo se perderían sus posts
export async function deleteUser(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  if (id === req.user.id)
    return error(res, "No puedes eliminar tu propia cuenta.", 400);

  try {
    const usuario = await prisma.user.findUnique({ where: { id } });
    if (!usuario) return error(res, "Usuario no encontrado.", 404);

    const totalPosts = await prisma.post.count({ where: { userId: id } });
    if (totalPosts > 0)
      return error(res, "No se puede eliminar: este usuario tiene posts asociados.", 409);

    await prisma.user.delete({ where: { id } });

    return success(res, "Usuario eliminado correctamente.");
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR deleteUser:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}