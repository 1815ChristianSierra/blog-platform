import express from "express";
import { autenticar, autorizar } from "../../middlewares/auth.js";
import {
  getMedia,
  getMediaById,
  insertMedia,
  deleteMedia,
  subirArchivo,
} from "./media.controller.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Media:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         postId:
 *           type: integer
 *           nullable: true
 *           example: 3
 *         filePath:
 *           type: string
 *           description: Ruta pública del archivo en este servidor.
 *           example: /uploads/3f1c2a8e-9b1d-4c1a-8f7e-5d2a9c7b1e11.png
 *         fileType:
 *           type: string
 *           enum: [image, video, document]
 *           example: image
 *     MediaSubida:
 *       type: object
 *       required: [file]
 *       properties:
 *         file:
 *           type: string
 *           format: binary
 *           description: JPG, PNG, WEBP, GIF, MP4, WEBM o PDF. Máximo 10 MB.
 *         postId:
 *           type: integer
 *           description: Opcional. Post al que se asocia el archivo.
 *           example: 3
 */

/**
 * @swagger
 * /media:
 *   get:
 *     summary: Listar archivos
 *     description: Requiere rol admin o editor. Se puede filtrar por post.
 *     tags: [Media]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: postId
 *         schema:
 *           type: integer
 *         description: Filtra los archivos de un post.
 *     responses:
 *       200:
 *         description: Archivos obtenidos correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Archivos obtenidos correctamente.
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Media'
 *       400:
 *         $ref: '#/components/responses/DatosInvalidos'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/", autenticar, autorizar("admin", "editor"), getMedia);

/**
 * @swagger
 * /media:
 *   post:
 *     summary: Subir un archivo
 *     description: >
 *       Requiere rol admin o editor. Se envía como multipart/form-data.
 *       Si se indica postId, el post debe existir y ser del usuario (o ser admin).
 *       El archivo queda disponible en la URL indicada en filePath.
 *     tags: [Media]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/MediaSubida'
 *     responses:
 *       201:
 *         description: Archivo subido correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Archivo subido correctamente.
 *                 data:
 *                   $ref: '#/components/schemas/Media'
 *       400:
 *         $ref: '#/components/responses/DatosInvalidos'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.post("/", autenticar, autorizar("admin", "editor"), subirArchivo, insertMedia);

/**
 * @swagger
 * /media/{id}:
 *   get:
 *     summary: Obtener un archivo por id
 *     description: Requiere rol admin o editor.
 *     tags: [Media]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Archivo obtenido correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Archivo obtenido correctamente.
 *                 data:
 *                   $ref: '#/components/schemas/Media'
 *       400:
 *         $ref: '#/components/responses/DatosInvalidos'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/:id", autenticar, autorizar("admin", "editor"), getMediaById);

/**
 * @swagger
 * /media/{id}:
 *   delete:
 *     summary: Eliminar un archivo
 *     description: >
 *       Requiere rol admin o editor. El admin borra cualquiera; el editor solo
 *       archivos de sus propios posts. Elimina también el archivo del disco.
 *     tags: [Media]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Archivo eliminado correctamente.
 *       400:
 *         $ref: '#/components/responses/DatosInvalidos'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.delete("/:id", autenticar, autorizar("admin", "editor"), deleteMedia);

export default router;