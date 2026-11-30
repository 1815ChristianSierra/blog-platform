// ── SESIONES ACTIVAS ──────────────────────────────────────────────
// Una cuenta solo puede tener UNA sesión abierta a la vez. Se guarda en memoria
// (la API corre en un solo proceso): id del usuario -> id del token vigente y su última actividad.
//
// Si alguien intenta entrar con una cuenta que ya está logueada, se rechaza.
// Si el usuario cerró el navegador sin salir, la cuenta queda bloqueada hasta que pasen
// estos minutos sin actividad; pasado ese tiempo, la sesión se considera terminada y se puede
// iniciar sesión de nuevo (la sesión anterior deja de funcionar).
const MINUTOS_INACTIVIDAD = 15;

const sesiones = new Map();

// ¿El usuario tiene una sesión abierta?
export function haySesionActiva(userId) {
  const sesion = sesiones.get(userId);
  if (!sesion || sesion.cerrada) return false;
  return Date.now() - sesion.ultimaActividad < MINUTOS_INACTIVIDAD * 60 * 1000;
}

// Registra la sesión nueva del usuario (reemplaza a la anterior)
export function iniciarSesion(userId, jti) {
  sesiones.set(userId, { jti, ultimaActividad: Date.now(), cerrada: false });
}

// ¿Este token es la sesión vigente del usuario? Si lo es, renueva su actividad.
export function validarSesion(userId, jti) {
  if (!jti) return false;

  const sesion = sesiones.get(userId);

  // Si el servidor se reinició no queda registro: el primer token válido vuelve a registrarse
  if (!sesion) {
    sesiones.set(userId, { jti, ultimaActividad: Date.now(), cerrada: false });
    return true;
  }

  // Otro token tomó la cuenta, o este ya cerró sesión
  if (sesion.jti !== jti || sesion.cerrada) return false;

  sesion.ultimaActividad = Date.now();
  return true;
}

// Libera la cuenta (solo si el token es el vigente). Queda marcada como cerrada para que
// ese mismo token no pueda volver a abrirla.
export function cerrarSesion(userId, jti) {
  const sesion = sesiones.get(userId);
  if (sesion && sesion.jti === jti) sesion.cerrada = true;
}