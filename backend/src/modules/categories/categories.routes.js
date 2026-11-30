import express from "express";
import { autenticar, autorizar } from "../../middlewares/auth.js";
import {
  getCategories,
  getCategoryById,
  insertCategory,
  updateCategory,
  deleteCategory,
} from "./categories.controller.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Categoria:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           maxLength: 255
 *           example: Node JS
 *         slug:
 *           type: string
 *           maxLength: 255
 *           example: nodejs
 *         description:
 *           type: string
 *           nullable: true
 *           example: Artículos sobre Node JS
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     CategoriaEntrada:
 *       type: object
 *       required: [name]
 *       properties:
 *         name:
 *           type: string
 *           maxLength: 255
 *           example: Node JS
 *         slug:
 *           type: string
 *           maxLength: 255
 *           description: >
 *             Opcional. Solo minúsculas, números y guiones. Si se omite al crear, se genera
 *             a partir del nombre; al actualizar, se conserva el actual.
 *           example: nodejs
 *         description:
 *           type: string
 *           nullable: true
 *           example: Artículos sobre Node JS
 */

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Listar categorías
 *     description: Endpoint público, no requiere token. Ordenadas por nombre.
 *     tags: [Categorías]
 *     security: []
 *     responses:
 *       200:
 *         description: Categorías obtenidas correctamente.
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
 *                   example: Categorías obtenidas correctamente.
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Categoria'
 *       404:
 *         description: No hay categorías registradas.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: No se encontraron categorías.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/", getCategories);

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Obtener una categoría por ID
 *     description: Endpoint público, no requiere token.
 *     tags: [Categorías]
 *     security: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Categoría obtenida correctamente.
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
 *                   example: Categoría obtenida correctamente.
 *                 data:
 *                   $ref: '#/components/schemas/Categoria'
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
 *         description: La categoría no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Categoría no encontrada.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/:id", getCategoryById);

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Crear una categoría
 *     description: Acceso para admin y editor. El slug debe ser único.
 *     tags: [Categorías]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoriaEntrada'
 *     responses:
 *       201:
 *         description: Categoría creada correctamente.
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
 *                   example: Categoría creada correctamente.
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
 *         description: Ya existe una categoría con ese slug.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Ya existe una categoría con ese slug.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.post("/", autenticar, autorizar("admin", "editor"), insertCategory);

/**
 * @swagger
 * /categories/{id}:
 *   put:
 *     summary: Actualizar una categoría
 *     description: Acceso para admin y editor.
 *     tags: [Categorías]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoriaEntrada'
 *     responses:
 *       200:
 *         description: Categoría actualizada correctamente.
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
 *                   example: Categoría actualizada correctamente.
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
 *         description: La categoría no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Categoría no encontrada.
 *               errors: null
 *       409:
 *         description: Ya existe una categoría con ese slug.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Ya existe una categoría con ese slug.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.put("/:id", autenticar, autorizar("admin", "editor"), updateCategory);

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Eliminar una categoría
 *     description: >
 *       Acceso solo para admin. Los posts no se borran: solo se elimina
 *       su vínculo con la categoría.
 *     tags: [Categorías]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Categoría eliminada correctamente.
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
 *                   example: Categoría eliminada correctamente.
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
 *         description: La categoría no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Categoría no encontrada.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.delete("/:id", autenticar, autorizar("admin"), deleteCategory);

export default router;