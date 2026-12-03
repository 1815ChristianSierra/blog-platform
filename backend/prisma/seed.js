import "dotenv/config";
import bcrypt from "bcryptjs";
import { faker } from "@faker-js/faker";
import prisma from "../src/config/prisma.js";

faker.seed(2025);

const PASSWORD = "Password123!";
const TOTAL_POSTS = 50;

const usersData = [
  { name: "Admin User", email: "admin@example.com", role: "admin" },
  { name: "Otis Morissette", email: "vreichel@example.org", role: "admin" },
  { name: "Gloria Marquardt", email: "ashleigh.batz@example.net", role: "editor" },
  { name: "Dr. Arnoldo Hahn II", email: "minerva77@example.com", role: "editor" },
  { name: "Caterina Brekke", email: "echamplin@example.org", role: "editor" },
  { name: "anderson", email: "anderson@example.com", role: "admin" },
    // Cuenta de lector para las pruebas E2E (verifica que un lector no entra al panel)
  { name: "Lector E2E", email: "lector.e2e@example.com", role: "user" },
];

const categoriesData = [
  { name: "Tecnologia", slug: "tecnologia", description: "Et accusantium laborum voluptates libero." },
  { name: "Diseño", slug: "diseno", description: "Ut ut necessitatibus ullam est debitis quis dicta." },
  { name: "Laravel", slug: "laravel", description: "Ipsum odio voluptas hic hic aperiam." },
  { name: "Node JS", slug: "nodejs", description: "Dolorem doloribus fugit et quae voluptas perspiciatis inventore." },
  { name: "Flutter", slug: "flutter", description: "Occaecati minima velit in eos in alias et." },
];

const tagsData = [
  { name: "Artisan", slug: "artisan" },
  { name: "php", slug: "php" },
  { name: "vscode", slug: "vscode" },
  { name: "developer", slug: "developer" },
  { name: "andercode", slug: "andercode" },
];

const statuses = ["published", "draft", "archived"];

const slugify = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function main() {
  const passwordHash = await bcrypt.hash(PASSWORD, 10);

  const users = [];
  for (const data of usersData) {
    const user = await prisma.user.upsert({
      where: { email: data.email },
      update: {},
      create: { ...data, password: passwordHash, emailVerifiedAt: new Date() },
    });
    users.push(user);
  }

  const categories = [];
  for (const data of categoriesData) {
    categories.push(
      await prisma.category.upsert({
        where: { slug: data.slug },
        update: {},
        create: data,
      })
    );
  }

  const tags = [];
  for (const data of tagsData) {
    tags.push(
      await prisma.tag.upsert({
        where: { slug: data.slug },
        update: {},
        create: data,
      })
    );
  }

  const usedSlugs = new Set();

  for (let i = 1; i <= TOTAL_POSTS; i++) {
    const title = faker.lorem.sentence({ min: 4, max: 8 });
    let slug = slugify(title);
    if (usedSlugs.has(slug)) {
      slug = `${slug}-${i}`;
    }
    usedSlugs.add(slug);

    const post = await prisma.post.upsert({
      where: { slug },
      update: {},
      create: {
        userId: faker.helpers.arrayElement(users).id,
        title,
        slug,
        content: faker.lorem.paragraphs({ min: 4, max: 5 }, "\n\n"),
        summary: faker.lorem.sentence(),
        status: faker.helpers.arrayElement(statuses),
        featuredImage: `blog/${faker.number.int({ min: 1, max: 20 })}.jpg`,
        publishedAt: faker.date.between({
          from: "2025-01-01T00:00:00Z",
          to: "2025-01-15T00:00:00Z",
        }),
      },
    });

    const postCategories = faker.helpers.arrayElements(categories, { min: 1, max: 3 });
    await prisma.postCategory.createMany({
      data: postCategories.map((category) => ({
        postId: post.id,
        categoryId: category.id,
      })),
      skipDuplicates: true,
    });

    const postTags = faker.helpers.arrayElements(tags, { min: 1, max: 5 });
    await prisma.postTag.createMany({
      data: postTags.map((tag) => ({
        postId: post.id,
        tagId: tag.id,
      })),
      skipDuplicates: true,
    });
  }

  console.log("Seed completado.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });