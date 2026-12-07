import express from "express";
import { autenticar } from "../../middlewares/auth.js";
import { getComments, insertComment, deleteComment } from "./comments.controller.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Comentario:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 12
 *         content:
 *           type: string
 *           maxLength: 1000
 *           example: Muy buen artículo, gracias por compartirlo.
 *         createdAt:
 *           type: string
 *           format: date-time
 *         author:
 *           type: object
 *           description: Solo se expone el nombre del autor, nunca su correo.
 *           properties:
 *             id:
 *               type: integer
 *               example: 3
 *             name:
 *               type: string
 *               example: Ana Pérez
 *     ComentarioCrear:
 *       type: object
 *       required: [content]
 *       properties:
 *         content:
 *           type: string
 *           minLength: 1
 *           maxLength: 1000
 *           example: Muy buen artículo, gracias por compartirlo.
 */

/**
 * @swagger
 * /posts/{postId}/comments:
 *   get:
 *     summary: Listar los comentarios de un artículo
 *     description: >
 *       Acceso público. Solo funciona con artículos publicados. Los más recientes van primero.
 *       Un artículo sin comentarios responde 200 con la lista vacía.
 *     tags: [Comentarios]
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Id del artículo
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 50
 *           default: 20
 *     responses:
 *       200:
 *         description: Comentarios obtenidos correctamente.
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
 *                   example: Comentarios obtenidos correctamente.
 *                 data:
 *                   type: object
 *                   properties:
 *                     items:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Comentario'
 *                     pagination:
 *                       type: object
 *                       properties:
 *                         page:
 *                           type: integer
 *                           example: 1
 *                         limit:
 *                           type: integer
 *                           example: 20
 *                         total:
 *                           type: integer
 *                           example: 35
 *                         totalPages:
 *                           type: integer
 *                           example: 2
 *       400:
 *         description: El id o los parámetros de paginación no son válidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Parámetros inválidos.
 *               errors: ["El límite no puede superar 50."]
 *       404:
 *         description: El artículo no existe o no está publicado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Artículo no encontrado.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/posts/:postId/comments", getComments);

/**
 * @swagger
 * /posts/{postId}/comments:
 *   post:
 *     summary: Comentar un artículo
 *     description: Acceso para cualquier usuario con sesión (admin, editor o user). Solo en artículos publicados.
 *     tags: [Comentarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: postId
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Id del artículo
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ComentarioCrear'
 *     responses:
 *       201:
 *         description: Comentario publicado correctamente.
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
 *                   example: Comentario publicado correctamente.
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 12
 *       400:
 *         description: Datos inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Datos inválidos.
 *               errors: ["El comentario es obligatorio."]
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       404:
 *         description: El artículo no existe o no está publicado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Artículo no encontrado.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.post("/posts/:postId/comments", autenticar, insertComment);

/**
 * @swagger
 * /comments/{id}:
 *   delete:
 *     summary: Eliminar un comentario
 *     description: >
 *       Puede eliminarlo su autor, el dueño del artículo o un admin.
 *     tags: [Comentarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Comentario eliminado correctamente.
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
 *                   example: Comentario eliminado correctamente.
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
 *         description: El comentario no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Comentario no encontrado.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.delete("/comments/:id", autenticar, deleteComment);

export default router;