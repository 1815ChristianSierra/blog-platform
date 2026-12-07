// Textos y opciones de la administración de usuarios del panel.

// El valor es el rol que guarda la API; el nombre es lo que se muestra
export const ROLES = [
  { valor: "admin", nombre: "Administrador" },
  { valor: "editor", nombre: "Editor" },
  { valor: "user", nombre: "Lector" },
];

// Nombre legible de un rol; si no se conoce, se devuelve tal cual
export function nombreRol(valor) {
  return ROLES.find((rol) => rol.valor === valor)?.nombre ?? valor;
}

// Avisos que se muestran en la lista según ?mensaje=
export const MENSAJES_USUARIOS = {
  creado: { ok: true, texto: "Usuario creado correctamente." },
  actualizado: {
    ok: true,
    texto:
      "Usuario actualizado correctamente. Si cambiaste su rol, se aplica la próxima vez que inicie sesión.",
  },
  eliminado: { ok: true, texto: "Usuario eliminado correctamente." },
  conposts: {
    ok: false,
    texto: "No se puede eliminar: este usuario tiene artículos. Primero hay que eliminarlos.",
  },
  error: { ok: false, texto: "No se pudo completar la operación." },
};

// Texto del diálogo de confirmación al eliminar
export function detalleEliminar(nombre, email) {
  return `Se eliminará la cuenta de "${nombre}" (${email}). Solo se puede eliminar a un usuario que no tenga artículos, y sus comentarios se eliminan con la cuenta.`;
}