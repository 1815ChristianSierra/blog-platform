import express from "express";
import { autenticar } from "../../middlewares/auth.js";
import { login, register, logout } from "./auth.controller.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     RegistroEntrada:
 *       type: object
 *       required: [name, email, password]
 *       properties:
 *         name:
 *           type: string
 *           maxLength: 255
 *           example: Lector Prueba
 *         email:
 *           type: string
 *           format: email
 *           maxLength: 255
 *           example: lector@example.com
 *         password:
 *           type: string
 *           minLength: 8
 *           maxLength: 255
 *           example: Clave12345
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: >
 *       No requiere token. Devuelve el JWT (vigencia de 8 horas)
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
 * /auth/register:
 *   post:
 *     summary: Registrarse como lector
 *     description: >
 *       No requiere token. Crea un usuario con rol user. El rol no se puede elegir:
 *       cualquier campo distinto de name, email y password se rechaza.
 *       No inicia sesión automáticamente; después se debe usar el login.
 *     tags: [Autenticación]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegistroEntrada'
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente.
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
 *                   example: Usuario registrado correctamente.
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 7
 *       400:
 *         description: Datos inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Datos inválidos.
 *               errors: ["El campo 'role' no está permitido."]
 *       409:
 *         description: Ya existe un usuario con ese email.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Ya existe un usuario con ese email.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.post("/register", register);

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