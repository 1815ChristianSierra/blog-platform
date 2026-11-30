import express from "express";
import { autenticar } from "../../middlewares/auth.js";
import { login, logout } from "./auth.controller.js";

const router = express.Router();

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: >
 *       Único endpoint que no requiere token. Devuelve el JWT (vigencia de 8 horas)
 *       que se envía en el header Authorization como Bearer en el resto de endpoints.
 *       Una cuenta solo puede tener una sesión abierta a la vez: si ya la tiene, el login se rechaza.
 *     tags: [Autenticación]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginEntrada'
 *     responses:
 *       200:
 *         description: Login exitoso.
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
 *                   example: Login exitoso.
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                     name:
 *                       type: string
 *                       example: Admin User
 *                     rol:
 *                       type: string
 *                       example: admin
 *       400:
 *         description: Datos inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Datos inválidos.
 *               errors: ["El email es obligatorio."]
 *       401:
 *         description: Credenciales incorrectas (email inexistente o contraseña errónea).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Credenciales incorrectas.
 *               errors: null
 *       409:
 *         description: El usuario ya tiene una sesión abierta en otro equipo.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Este usuario ya tiene una sesión abierta en otro equipo.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.post("/login", login);

/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Cerrar sesión
 *     description: >
 *       Libera la sesión abierta del usuario para que pueda iniciar sesión de nuevo,
 *       en este u otro equipo. Requiere token.
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sesión cerrada correctamente.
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
 *                   example: Sesión cerrada correctamente.
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.post("/logout", autenticar, logout);

export default router;