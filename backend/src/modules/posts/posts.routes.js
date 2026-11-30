import express from "express";
import { autenticar, autorizar } from "../../middlewares/auth.js";
import {
  getPosts,
  getPostBySlug,
  getManagePosts,
  getPostById,
  insertPost,
  updatePost,
  deletePost,
} from "./posts.controller.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     RelacionSimple:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 4
 *         name:
 *           type: string
 *           example: Node JS
 *         slug:
 *           type: string
 *           example: nodejs
 *     Post:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         userId:
 *           type: integer
 *           example: 2
 *         title:
 *           type: string
 *           maxLength: 255
 *           example: Mi primer post
 *         slug:
 *           type: string
 *           maxLength: 255
 *           example: mi-primer-post
 *         summary:
 *           type: string
 *           nullable: true
 *           example: Resumen corto del post
 *         status:
 *           type: string
 *           enum: [draft, published, archived]
 *           example: published
 *         featuredImage:
 *           type: string
 *           nullable: true
 *           example: blog/14.jpg
 *         publishedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *         author:
 *           type: object
 *           properties:
 *             id:
 *               type: integer
 *               example: 2
 *             name:
 *               type: string
 *               example: Otis Morissette
 *         categories:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/RelacionSimple'
 *         tags:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/RelacionSimple'
 *     PostDetalle:
 *       allOf:
 *         - $ref: '#/components/schemas/Post'
 *         - type: object
 *           properties:
 *             content:
 *               type: string
 *               example: Contenido completo del post...
 *     PostEntrada:
 *       type: object
 *       required: [title, content]
 *       properties:
 *         title:
 *           type: string
 *           maxLength: 255
 *           example: Mi primer post
 *         slug:
 *           type: string
 *           maxLength: 255
 *           description: >
 *             Opcional. Solo minúsculas, números y guiones. Si se omite al crear, se genera
 *             a partir del título; al actualizar, se conserva el actual.
 *           example: mi-primer-post
 *         content:
 *           type: string
 *           example: Contenido completo del post...
 *         summary:
 *           type: string
 *           nullable: true
 *           example: Resumen corto del post
 *         status:
 *           type: string
 *           enum: [draft, published, archived]
 *           description: Al crear, por defecto draft. Al actualizar, si se omite se conserva el actual.
 *         featuredImage:
 *           type: string
 *           maxLength: 255
 *           nullable: true
 *           example: blog/14.jpg
 *         publishedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *           description: Opcional. Si el post se publica sin fecha, se usa la fecha actual.
 *         categoryIds:
 *           type: array
 *           items:
 *             type: integer
 *           description: Ids de categorías. Al actualizar, si se omite se conservan; con [] se quitan todas.
 *           example: [1, 4]
 *         tagIds:
 *           type: array
 *           items:
 *             type: integer
 *           description: Ids de etiquetas. Al actualizar, si se omite se conservan; con [] se quitan todas.
 *           example: [2]
 *     Paginacion:
 *       type: object
 *       properties:
 *         page:
 *           type: integer
 *           example: 1
 *         limit:
 *           type: integer
 *           example: 10
 *         total:
 *           type: integer
 *           example: 27
 *         totalPages:
 *           type: integer
 *           example: 3
 *   responses:
 *     DatosInvalidos:
 *       description: Datos o parámetros inválidos.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RespuestaError'
 *           example:
 *             success: false
 *             message: Datos inválidos.
 *             errors: ["El título es obligatorio."]
 *     NoEncontrado:
 *       description: El recurso solicitado no existe.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RespuestaError'
 *           example:
 *             success: false
 *             message: Post no encontrado.
 *             errors: null
 *     Conflicto:
 *       description: Ya existe un registro con ese slug.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RespuestaError'
 *           example:
 *             success: false
 *             message: Ya existe un post con ese slug.
 *             errors: null
 */

/**
 * @swagger
 * /posts:
 *   get:
 *     summary: Listar posts publicados
 *     description: >
 *       Endpoint público, no requiere token. Solo devuelve posts con estado published,
 *       del más reciente al más antiguo, paginados. No incluye el contenido completo.
 *     tags: [Posts]
 *     security: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 50, default: 10 }
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *         description: Slug de la categoría.
 *       - in: query
 *         name: tag
 *         schema: { type: string }
 *         description: Slug de la etiqueta.
 *       - in: query
 *         name: search
 *         schema: { type: string, maxLength: 100 }
 *         description: Busca en el título y en el resumen.
 *     responses:
 *       200:
 *         description: Posts obtenidos correctamente (la lista puede venir vacía).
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
 *                   example: Posts obtenidos correctamente.
 *                 data:
 *                   type: object
 *                   properties:
 *                     items:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Post'
 *                     pagination:
 *                       $ref: '#/components/schemas/Paginacion'
 *       400:
 *         $ref: '#/components/responses/DatosInvalidos'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/", getPosts);

/**
 * @swagger
 * /posts/slug/{slug}:
 *   get:
 *     summary: Obtener un post publicado por su slug
 *     description: Endpoint público, no requiere token. Incluye el contenido completo.
 *     tags: [Posts]
 *     security: []
 *     parameters:
 *       - in: path
 *         name: slug
 *         required: true
 *         schema: { type: string }
 *         example: mi-primer-post
 *     responses:
 *       200:
 *         description: Post obtenido correctamente.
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
 *                   example: Post obtenido correctamente.
 *                 data:
 *                   $ref: '#/components/schemas/PostDetalle'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/slug/:slug", getPostBySlug);

/**
 * @swagger
 * /posts/manage:
 *   get:
 *     summary: Listar posts para gestión
 *     description: >
 *       Acceso para admin y editor. Incluye borradores y archivados. El admin ve todos
 *       los posts; el editor solo los suyos. No incluye el contenido completo.
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 50, default: 10 }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [draft, published, archived] }
 *     responses:
 *       200:
 *         description: Posts obtenidos correctamente (la lista puede venir vacía).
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
 *                   example: Posts obtenidos correctamente.
 *                 data:
 *                   type: object
 *                   properties:
 *                     items:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Post'
 *                     pagination:
 *                       $ref: '#/components/schemas/Paginacion'
 *       400:
 *         $ref: '#/components/responses/DatosInvalidos'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/manage", autenticar, autorizar("admin", "editor"), getManagePosts);

/**
 * @swagger
 * /posts/{id}:
 *   get:
 *     summary: Obtener un post por ID (cualquier estado)
 *     description: >
 *       Acceso para admin y editor. El admin puede ver cualquier post;
 *       el editor solo los suyos. Incluye el contenido completo.
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Post obtenido correctamente.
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
 *                   example: Post obtenido correctamente.
 *                 data:
 *                   $ref: '#/components/schemas/PostDetalle'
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
router.get("/:id", autenticar, autorizar("admin", "editor"), getPostById);

/**
 * @swagger
 * /posts:
 *   post:
 *     summary: Crear un post
 *     description: >
 *       Acceso para admin y editor. El autor es el usuario del token. El slug debe ser único.
 *       Las categorías y etiquetas indicadas deben existir.
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PostEntrada'
 *     responses:
 *       201:
 *         description: Post creado correctamente.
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
 *                   example: Post creado correctamente.
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 51
 *                     slug:
 *                       type: string
 *                       example: mi-primer-post
 *       400:
 *         $ref: '#/components/responses/DatosInvalidos'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         description: Alguna de las categorías o etiquetas indicadas no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Alguna de las categorías indicadas no existe.
 *               errors: null
 *       409:
 *         $ref: '#/components/responses/Conflicto'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.post("/", autenticar, autorizar("admin", "editor"), insertPost);

/**
 * @swagger
 * /posts/{id}:
 *   put:
 *     summary: Actualizar un post
 *     description: >
 *       Acceso para admin y editor. El admin puede modificar cualquier post;
 *       el editor solo los suyos.
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PostEntrada'
 *     responses:
 *       200:
 *         description: Post actualizado correctamente.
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
 *                   example: Post actualizado correctamente.
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       400:
 *         $ref: '#/components/responses/DatosInvalidos'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         $ref: '#/components/responses/NoEncontrado'
 *       409:
 *         $ref: '#/components/responses/Conflicto'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.put("/:id", autenticar, autorizar("admin", "editor"), updatePost);

/**
 * @swagger
 * /posts/{id}:
 *   delete:
 *     summary: Eliminar un post
 *     description: >
 *       Acceso para admin y editor. El admin puede eliminar cualquier post;
 *       el editor solo los suyos. También se eliminan sus vínculos con categorías
 *       y etiquetas, y sus registros de media.
 *     tags: [Posts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Post eliminado correctamente.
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
 *                   example: Post eliminado correctamente.
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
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
router.delete("/:id", autenticar, autorizar("admin", "editor"), deletePost);

export default router;