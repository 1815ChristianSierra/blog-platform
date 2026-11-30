import express from "express";
import { autenticar, autorizar } from "../../middlewares/auth.js";
import {
  getUsers,
  getMe,
  getUserById,
  insertUser,
  updateUser,
  deleteUser,
} from "./users.controller.js";

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           maxLength: 255
 *           example: Admin User
 *         email:
 *           type: string
 *           format: email
 *           maxLength: 255
 *           example: admin@example.com
 *         descripcion:
 *           type: string
 *           nullable: true
 *         urlfacebook:
 *           type: string
 *           nullable: true
 *         urlinstagram:
 *           type: string
 *           nullable: true
 *         urlyoutube:
 *           type: string
 *           nullable: true
 *         role:
 *           type: string
 *           enum: [admin, editor, user]
 *           example: admin
 *         emailVerifiedAt:
 *           type: string
 *           format: date-time
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     UsuarioCrear:
 *       type: object
 *       required: [name, email, password, role]
 *       properties:
 *         name:
 *           type: string
 *           maxLength: 255
 *           example: Juan Pérez
 *         email:
 *           type: string
 *           format: email
 *           maxLength: 255
 *           example: juan@example.com
 *         password:
 *           type: string
 *           minLength: 8
 *           maxLength: 255
 *           example: Clave12345
 *         role:
 *           type: string
 *           enum: [admin, editor, user]
 *           example: editor
 *         descripcion:
 *           type: string
 *           nullable: true
 *         urlfacebook:
 *           type: string
 *           nullable: true
 *           example: https://facebook.com/juan
 *         urlinstagram:
 *           type: string
 *           nullable: true
 *           example: https://instagram.com/juan
 *         urlyoutube:
 *           type: string
 *           nullable: true
 *           example: https://youtube.com/@juan
 *     UsuarioActualizar:
 *       type: object
 *       required: [name, email, role]
 *       properties:
 *         name:
 *           type: string
 *           maxLength: 255
 *           example: Juan Pérez
 *         email:
 *           type: string
 *           format: email
 *           maxLength: 255
 *           example: juan@example.com
 *         password:
 *           type: string
 *           minLength: 8
 *           maxLength: 255
 *           nullable: true
 *           description: Opcional. Si se omite o va vacía, se conserva la contraseña actual.
 *           example: NuevaClave123
 *         role:
 *           type: string
 *           enum: [admin, editor, user]
 *           example: editor
 *         descripcion:
 *           type: string
 *           nullable: true
 *           description: Opcional. Si se omite se conserva; si va vacía se borra.
 *         urlfacebook:
 *           type: string
 *           nullable: true
 *         urlinstagram:
 *           type: string
 *           nullable: true
 *         urlyoutube:
 *           type: string
 *           nullable: true
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Listar usuarios
 *     description: Acceso solo para admin. No incluye la contraseña.
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuarios obtenidos correctamente.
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
 *                   example: Usuarios obtenidos correctamente.
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Usuario'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         description: No hay usuarios registrados.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: No se encontraron usuarios.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/", autenticar, autorizar("admin"), getUsers);

/**
 * @swagger
 * /users/me:
 *   get:
 *     summary: Obtener el perfil del usuario con sesión
 *     description: Acceso para cualquier usuario con sesión (admin, editor o user). No incluye la contraseña.
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil obtenido correctamente.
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
 *                   example: Perfil obtenido correctamente.
 *                 data:
 *                   $ref: '#/components/schemas/Usuario'
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       404:
 *         description: El usuario del token ya no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Usuario no encontrado.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/me", autenticar, getMe);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     description: Acceso solo para admin. No incluye la contraseña.
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Usuario obtenido correctamente.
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
 *                   example: Usuario obtenido correctamente.
 *                 data:
 *                   $ref: '#/components/schemas/Usuario'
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
 *         description: El usuario no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Usuario no encontrado.
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.get("/:id", autenticar, autorizar("admin"), getUserById);

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear un usuario
 *     description: >
 *       Acceso solo para admin. La contraseña se guarda como hash bcrypt.
 *       El email debe ser único.
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioCrear'
 *     responses:
 *       201:
 *         description: Usuario creado correctamente.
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
 *                   example: Usuario creado correctamente.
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
 *               errors: ["La contraseña debe tener al menos 8 caracteres."]
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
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
router.post("/", autenticar, autorizar("admin"), insertUser);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Actualizar un usuario
 *     description: >
 *       Acceso solo para admin. La contraseña es opcional: si no se envía
 *       o va vacía, se conserva la actual. Un admin no puede cambiar su propio rol.
 *       El cambio de rol se aplica cuando el usuario inicia sesión de nuevo.
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioActualizar'
 *     responses:
 *       200:
 *         description: Usuario actualizado correctamente.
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
 *                   example: Usuario actualizado correctamente.
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       400:
 *         description: Datos inválidos, id incorrecto o intento de cambiar el propio rol.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Datos inválidos.
 *               errors: ["El email no tiene un formato válido."]
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         description: El usuario no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Usuario no encontrado.
 *               errors: null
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
router.put("/:id", autenticar, autorizar("admin"), updateUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Eliminar un usuario
 *     description: >
 *       Acceso solo para admin. No se puede eliminar la propia cuenta ni un usuario
 *       que tenga posts asociados.
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Usuario eliminado correctamente.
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
 *                   example: Usuario eliminado correctamente.
 *                 data:
 *                   type: object
 *                   nullable: true
 *                   example: null
 *       400:
 *         description: Id incorrecto o intento de eliminar la propia cuenta.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: No puedes eliminar tu propia cuenta.
 *               errors: null
 *       401:
 *         $ref: '#/components/responses/NoAutenticado'
 *       403:
 *         $ref: '#/components/responses/SinPermiso'
 *       404:
 *         description: El usuario no existe.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: Usuario no encontrado.
 *               errors: null
 *       409:
 *         description: El usuario tiene posts asociados.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaError'
 *             example:
 *               success: false
 *               message: "No se puede eliminar: este usuario tiene posts asociados."
 *               errors: null
 *       500:
 *         $ref: '#/components/responses/ErrorServidor'
 */
router.delete("/:id", autenticar, autorizar("admin"), deleteUser);

export default router;