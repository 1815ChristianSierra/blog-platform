import express from "express";
import { autenticar, autorizar } from "../../middlewares/auth.js";
import {
  getTags,
  getTagById,
  insertTag,
  updateTag,
  deleteTag,
} from "./tags.controller.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Etiqueta:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           maxLength: 255
 *           example: developer
 *         slug:
 *           type: string
 *           maxLength: 255
 *           example: developer
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     EtiquetaEntrada:
 *       type: object
 *       required: [name]
 *       properties:
 *         name:
 *           type: string
 *           maxLength: 255
 *           example: developer
 *         slug:
 *           type: string
 *           maxLength: 255
 *           description: >
 *             Opcional. Solo minúsculas, números y guiones. Si se omite al crear, se genera
 *             a partir del nombre; al actualizar, se conserva el actual.
 *           example: developer
 */

/**
 * @swagger
 * /tags:
 *   get:
 *     summary: Listar etiquetas
 *     description: Endpoint público, no requiere token. Ordenadas por nombre.
 *     tags: [Etiquetas]
 *     security: []
 *     responses:
 *       200:
 *         description: Etiquetas obtenidas correctamente.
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
 *                   example: Etiquetas obtenidas correctamente.
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Etiqueta'
 *       404:
 *         description: No hay etiquetas registradas.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: No se encontraron etiquetas.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/", getTags);

/**
 * @swagger
 * /tags/{id}:
 *   get:
 *     summary: Obtener una etiqueta por ID
 *     description: Endpoint público, no requiere token.
 *     tags: [Etiquetas]
 *     security: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Etiqueta obtenida correctamente.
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
 *                   example: Etiqueta obtenida correctamente.
 *                 data:
 *                   $ref: '#/components/schemas/Etiqueta'
 *       400:
 *         description: El id no es un número entero positivo.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: El id debe ser un número entero positivo.
 *               errors: null
 *       404:
 *         description: La etiqueta no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Etiqueta no encontrada.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/:id", getTagById);

/**
 * @swagger
 * /tags:
 *   post:
 *     summary: Crear una etiqueta
 *     description: Acceso para admin y editor. El slug debe ser único.
 *     tags: [Etiquetas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EtiquetaEntrada'
 *     responses:
 *       201:
 *         description: Etiqueta creada correctamente.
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
 *                   example: Etiqueta creada correctamente.
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 6
 *       400:
 *         description: Datos inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Datos inválidos.
 *               errors: ["El nombre es obligatorio."]
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       409:
 *         description: Ya existe una etiqueta con ese slug.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Ya existe una etiqueta con ese slug.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.post("/", autenticar, autorizar("admin", "editor"), insertTag);

/**
 * @swagger
 * /tags/{id}:
 *   put:
 *     summary: Actualizar una etiqueta
 *     description: Acceso para admin y editor.
 *     tags: [Etiquetas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EtiquetaEntrada'
 *     responses:
 *       200:
 *         description: Etiqueta actualizada correctamente.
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
 *                   example: Etiqueta actualizada correctamente.
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       400:
 *         description: Datos inválidos o id incorrecto.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Datos inválidos.
 *               errors: ["El nombre es obligatorio."]
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         description: La etiqueta no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Etiqueta no encontrada.
 *               errors: null
 *       409:
 *         description: Ya existe una etiqueta con ese slug.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Ya existe una etiqueta con ese slug.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.put("/:id", autenticar, autorizar("admin", "editor"), updateTag);

/**
 * @swagger
 * /tags/{id}:
 *   delete:
 *     summary: Eliminar una etiqueta
 *     description: >
 *       Acceso solo para admin. Los posts no se borran: solo se elimina
 *       su vínculo con la etiqueta.
 *     tags: [Etiquetas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Etiqueta eliminada correctamente.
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
 *                   example: Etiqueta eliminada correctamente.
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       400:
 *         description: El id no es un número entero positivo.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: El id debe ser un número entero positivo.
 *               errors: null
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         description: La etiqueta no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Etiqueta no encontrada.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.delete("/:id", autenticar, autorizar("admin"), deleteTag);

export default router;