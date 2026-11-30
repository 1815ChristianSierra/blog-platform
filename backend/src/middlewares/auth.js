import jwt from "jsonwebtoken";
import { validarSesion } from "../utils/sesiones.js";

// ── AUTENTICACIÓN ─────────────────────────────────────────────────
// Verifica que el token existe y es válido
export function autenticar(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "No hay sesión activa. Inicia sesión primero.",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Token no encontrado.",
    });
  }

  try {
    const datosDelToken = jwt.verify(token, process.env.JWT_SECRET);

    // El token debe ser la sesión vigente del usuario: si inició sesión en otro equipo
    // o la cerró, este token ya no vale aunque no haya expirado
    if (!validarSesion(datosDelToken.id, datosDelToken.jti)) {
      return res.status(401).json({
        success: false,
        message: "Tu sesión ya no es válida. Inicia sesión nuevamente.",
      });
    }

    req.user = datosDelToken;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Token inválido o expirado. Inicia sesión nuevamente.",
    });
  }
}

// ── AUTORIZACIÓN ──────────────────────────────────────────────────
// Verifica que el rol del usuario tiene permiso para esta acción
export function autorizar(...rolesPermitidos) {
  return (req, res, next) => {
    if (!rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({
        success: false,
        message: "No tienes permiso para realizar esta acción.",
      });
    }
    next();
  };
}