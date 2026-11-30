import bcrypt from "bcryptjs";
import request from "supertest";
import prisma from "../src/config/prisma.js";

export const PASSWORD = "Clave12345";

let contador = 0;

// Deja la base de pruebas vacía (solo se usa contra blog_test)
export async function limpiarBD() {
  await prisma.media.deleteMany();
  await prisma.postTag.deleteMany();
  await prisma.postCategory.deleteMany();
  await prisma.post.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();
}

// Crea un usuario directamente en la BD (hash rápido para no alargar las pruebas)
export async function crearUsuario(role) {
  contador += 1;
  return prisma.user.create({
    data: {
      name: `Usuario ${role} ${contador}`,
      email: `${role}${contador}@test.com`,
      password: await bcrypt.hash(PASSWORD, 4),
      role,
    },
  });
}

// Hace login por la API y devuelve el token
export async function obtenerToken(app, email) {
  const res = await request(app)
    .post("/auth/login")
    .send({ email, password: PASSWORD });
  return res.body.data.token;
}

export const bearer = (token) => ({ Authorization: `Bearer ${token}` });