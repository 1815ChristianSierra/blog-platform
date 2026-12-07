// Textos y rutas de los catálogos que se administran desde el panel.
// La clave (categorias, etiquetas) es también la ruta: /panel/categorias
export const CATALOGOS = {
  categorias: {
    api: "/categories",
    conDescripcion: true,
    titulo: "Categorías",
    descripcion: "Organizan los artículos por tema.",
    vacio: "Todavía no hay categorías.",
    nueva: "Nueva categoría",
    editar: "Editar categoría",
    crear: "Crear categoría",
    errorLista: "No se pudieron cargar las categorías. Intenta de nuevo en unos minutos.",
    errorCarga: "No se pudo cargar la categoría. Intenta de nuevo en unos minutos.",
    errorGuardar: "No se pudo guardar la categoría.",
    pregunta: "¿Eliminar esta categoría?",
    detalle: (nombre) =>
      `Se eliminará "${nombre}". Los artículos que la usan no se eliminan; solo dejan de tenerla.`,
    mensajes: {
      creado: { ok: true, texto: "Categoría creada correctamente." },
      actualizado: { ok: true, texto: "Categoría actualizada correctamente." },
      eliminado: { ok: true, texto: "Categoría eliminada correctamente." },
      sinpermiso: { ok: false, texto: "Solo un administrador puede eliminar categorías." },
      error: { ok: false, texto: "No se pudo completar la operación." },
    },
  },
  etiquetas: {
    api: "/tags",
    conDescripcion: false,
    titulo: "Etiquetas",
    descripcion: "Palabras clave para encontrar artículos relacionados.",
    vacio: "Todavía no hay etiquetas.",
    nueva: "Nueva etiqueta",
    editar: "Editar etiqueta",
    crear: "Crear etiqueta",
    errorLista: "No se pudieron cargar las etiquetas. Intenta de nuevo en unos minutos.",
    errorCarga: "No se pudo cargar la etiqueta. Intenta de nuevo en unos minutos.",
    errorGuardar: "No se pudo guardar la etiqueta.",
    pregunta: "¿Eliminar esta etiqueta?",
    detalle: (nombre) =>
      `Se eliminará "${nombre}". Los artículos que la usan no se eliminan; solo dejan de tenerla.`,
    mensajes: {
      creado: { ok: true, texto: "Etiqueta creada correctamente." },
      actualizado: { ok: true, texto: "Etiqueta actualizada correctamente." },
      eliminado: { ok: true, texto: "Etiqueta eliminada correctamente." },
      sinpermiso: { ok: false, texto: "Solo un administrador puede eliminar etiquetas." },
      error: { ok: false, texto: "No se pudo completar la operación." },
    },
  },
};

// Devuelve la configuración de un catálogo, o null si el nombre no existe
export function getCatalogo(tipo) {
  return Object.hasOwn(CATALOGOS, tipo) ? CATALOGOS[tipo] : null;
}