import crypto from "crypto";
import multer from "multer";
import prisma from "../../config/prisma.js";
import { UPLOADS_DIR } from "../../config/uploads.js";
import { borrarArchivo } from "../../utils/archivos.js";
import { parseId } from "../../utils/id.js";
import { success, error } from "../../utils/response.js";

// ── CONFIGURACIÓN DE SUBIDA ───────────────────────────────────────

const MAX_BYTES = 8 * 1000 * 1000; // 8 MB (límite recomendado por Sonar para subidas)

// Tipos permitidos: mimetype → { extensión, fileType de la BD }
const TIPOS_PERMITIDOS = {
  "image/jpeg": { ext: ".jpg", fileType: "image" },
  "image/png": { ext: ".png", fileType: "image" },
  "image/webp": { ext: ".webp", fileType: "image" },
  "image/gif": { ext: ".gif", fileType: "image" },
  "video/mp4": { ext: ".mp4", fileType: "video" },
  "video/webm": { ext: ".webm", fileType: "video" },
  "application/pdf": { ext: ".pdf", fileType: "document" },
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  // Nunca se usa el nombre original: se genera uno aleatorio
  filename: (req, file, cb) =>
    cb(null, `${crypto.randomUUID()}${TIPOS_PERMITIDOS[file.mimetype].ext}`),
});

const upload = multer({
  storage,
  limits: { fileSize: MAX_BYTES, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!TIPOS_PERMITIDOS[file.mimetype]) {
      const err = new Error("Tipo de archivo no permitido.");
      err.code = "TIPO_NO_PERMITIDO";
      return cb(err);
    }
    cb(null, true);
  },
}).single("file");

// Middleware que envuelve a multer para responder con el formato de la API
export function subirArchivo(req, res, next) {
  upload(req, res, (err) => {
    if (!err) return next();

    if (err.code === "LIMIT_FILE_SIZE")
      return error(res, "El archivo supera el tamaño máximo de 8 MB.", 400);
    if (err.code === "TIPO_NO_PERMITIDO")
      return error(
        res,
        "Tipo de archivo no permitido. Se aceptan JPG, PNG, WEBP, GIF, MP4, WEBM y PDF.",
        400
      );
    if (err.code === "LIMIT_UNEXPECTED_FILE")
      return error(res, "Envía un solo archivo en el campo 'file'.", 400);

    console.error(`[${new Date().toISOString()}] ERROR upload:`, err);
    return error(res, "Error interno del servidor.", 500);
  });
}

// ── HELPERS ───────────────────────────────────────────────────────

// Borra el archivo físico (si ya no existe, no pasa nada)
//async function borrarArchivo(filePath) {
//  await fs.promises
//    .unlink(path.join(UPLOADS_DIR, path.basename(filePath)))
//    .catch(() => {});
//}

// Admin gestiona todo; los demás solo posts propios
function puedeGestionar(user, post) {
  return user.rol === "admin" || post.userId === user.id;
}

// ── GET /media ────────────────────────────────────────────────────
export async function getMedia(req, res) {
  try {
    const where = {};

    if (req.query.postId !== undefined) {
      const postId = parseId(req.query.postId);
      if (!postId) return error(res, "El postId no es válido.", 400);
      where.postId = postId;
    }

    const archivos = await prisma.media.findMany({
      where,
      orderBy: { id: "desc" },
    });

    if (archivos.length === 0)
      return error(res, "No se encontraron archivos.", 404);

    return success(res, "Archivos obtenidos correctamente.", archivos);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getMedia:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── GET /media/:id ────────────────────────────────────────────────
export async function getMediaById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id no es válido.", 400);

  try {
    const archivo = await prisma.media.findUnique({ where: { id } });
    if (!archivo) return error(res, "Archivo no encontrado.", 404);

    return success(res, "Archivo obtenido correctamente.", archivo);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getMediaById:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── POST /media ───────────────────────────────────────────────────
export async function insertMedia(req, res) {
  // Si algo falla después de subir, se borra el archivo para no dejar basura
  const archivo = req.file;
  if (!archivo) return error(res, "Debes enviar un archivo en el campo 'file'.", 400);

  const rutaPublica = `/uploads/${archivo.filename}`;

  try {
    let postId = null;

    if (req.body?.postId !== undefined && req.body.postId !== "") {
      postId = parseId(req.body.postId);
      if (!postId) {
        await borrarArchivo(rutaPublica);
        return error(res, "El postId no es válido.", 400);
      }

      const post = await prisma.post.findUnique({
        where: { id: postId },
        select: { id: true, userId: true },
      });
      if (!post) {
        await borrarArchivo(rutaPublica);
        return error(res, "El post indicado no existe.", 404);
      }
      if (!puedeGestionar(req.user, post)) {
        await borrarArchivo(rutaPublica);
        return error(res, "No tienes permiso para agregar archivos a este post.", 403);
      }
    }

    const media = await prisma.media.create({
      data: {
        postId,
        filePath: rutaPublica,
        fileType: TIPOS_PERMITIDOS[archivo.mimetype].fileType,
      },
    });

    return success(res, "Archivo subido correctamente.", media, 201);
  } catch (err) {
    await borrarArchivo(rutaPublica);
    console.error(`[${new Date().toISOString()}] ERROR insertMedia:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── DELETE /media/:id ─────────────────────────────────────────────
export async function deleteMedia(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id no es válido.", 400);

  try {
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) return error(res, "Archivo no encontrado.", 404);

    // Permisos: admin siempre; si pertenece a un post, también su autor.
    // Un archivo sin post solo lo borra el admin.
    let autorizado = req.user.rol === "admin";
    if (!autorizado && media.postId) {
      const post = await prisma.post.findUnique({
        where: { id: media.postId },
        select: { userId: true },
      });
      autorizado = !!post && post.userId === req.user.id;
    }
    if (!autorizado)
      return error(res, "No tienes permiso para eliminar este archivo.", 403);

    await prisma.media.delete({ where: { id } });
    await borrarArchivo(media.filePath);

    return success(res, "Archivo eliminado correctamente.");
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR deleteMedia:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}