import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import Joi from "joi";
import prisma from "../../config/prisma.js";
import { haySesionActiva, iniciarSesion, cerrarSesion } from "../../utils/sesiones.js";
import { success, error } from "../../utils/response.js";

// ── VALIDACIONES ──────────────────────────────────────────────────

// Para login
const esquemaLogin = Joi.object({
  email: Joi.string().email().required().messages({
    "string.base": "El email debe ser texto.",
    "string.email": "El email no tiene un formato válido.",
    "any.required": "El email es obligatorio.",
  }),
  password: Joi.string().required().messages({
    "string.base": "La contraseña debe ser texto.",
    "any.required": "La contraseña es obligatoria.",
  }),
});

// ── LOGIN ─────────────────────────────────────────────────────────
// Este es el único endpoint que no necesita token
// Aquí es donde se genera el token después de verificar credenciales
export async function login(req, res) {
  // 1. Validar que llegaron email y password
  const { error: joiError } = esquemaLogin.validate(req.body ?? {}, { abortEarly: false });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  try {
    // 2. Buscar el usuario por email
    const usuario = await prisma.user.findUnique({
      where: { email: req.body.email },
      select: { id: true, name: true, email: true, password: true, role: true },
    });

    // 3. Si no existe el email, rechazar
    // El mensaje es genérico a propósito — no le decimos si el email existe o no
    if (!usuario) {
      return error(res, "Credenciales incorrectas.", 401);
    }

    // 4. Verificar que la contraseña coincide con el hash guardado
    const passwordCorrecta = await bcrypt.compare(req.body.password, usuario.password);

    if (!passwordCorrecta) {
      return error(res, "Credenciales incorrectas.", 401);
    }

    // 5. Una cuenta solo puede tener una sesión abierta: si ya está conectada en otro equipo,
    //    se rechaza este intento y la sesión que ya estaba abierta no se toca.
    //    (Se revisa después de la contraseña para no dar información a quien no la conoce.)
    if (haySesionActiva(usuario.id)) {
      return error(res, "Este usuario ya tiene una sesión abierta en otro equipo.", 409);
    }

    // 6. Generar el token con la información que necesitaremos en cada request.
    //    jti identifica esta sesión: auth.js lo compara con el de la sesión vigente.
    const jti = crypto.randomUUID();
    const token = jwt.sign(
      {
        id: usuario.id,
        name: usuario.name,
        rol: usuario.role,
        jti: jti,
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );
    iniciarSesion(usuario.id, jti);

    // 7. Devolver el token — el cliente lo guarda y lo manda en cada request siguiente
    return success(res, "Login exitoso.", {
      token: token,
      name: usuario.name,
      rol: usuario.role,
    });
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR login:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── LOGOUT ────────────────────────────────────────────────────────
// Libera la sesión del usuario para que pueda iniciar sesión de nuevo, en este u otro equipo.
// Solo libera la sesión del token que lo pide: si ya no es el vigente, no toca la sesión actual.
export async function logout(req, res) {
  cerrarSesion(req.user.id, req.user.jti);
  return success(res, "Sesión cerrada correctamente.");
}