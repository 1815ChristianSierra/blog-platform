import Joi from "joi";
import prisma from "../../config/prisma.js";
import { success, error } from "../../utils/response.js";
import { borrarArchivo } from "../../utils/archivos.js";
import { parseId } from "../../utils/id.js";
import { slugify } from "../../utils/slug.js";

// ── VALIDACIONES ──────────────────────────────────────────────────

const idsUnicos = Joi.array()
  .items(Joi.number().integer().positive())
  .unique()
  .messages({
    "array.base": "Debe ser una lista de ids.",
    "array.unique": "La lista no puede tener ids repetidos.",
    "number.base": "Los ids deben ser números.",
    "number.integer": "Los ids deben ser números enteros.",
    "number.positive": "Los ids deben ser números positivos.",
  });

// Sirve para crear y para actualizar
const esquemaPost = Joi.object({
  title: Joi.string().trim().max(255).required().messages({
    "string.base": "El título debe ser texto.",
    "string.empty": "El título es obligatorio.",
    "string.max": "El título no puede superar 255 caracteres.",
    "any.required": "El título es obligatorio.",
  }),
  slug: Joi.string()
    .max(255)
    .pattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional()
    .messages({
      "string.base": "El slug debe ser texto.",
      "string.max": "El slug no puede superar 255 caracteres.",
      "string.pattern.base": "El slug solo puede tener minúsculas, números y guiones.",
    }),
  content: Joi.string().trim().required().messages({
    "string.base": "El contenido debe ser texto.",
    "string.empty": "El contenido es obligatorio.",
    "any.required": "El contenido es obligatorio.",
  }),
  summary: Joi.string().allow("", null).optional().messages({
    "string.base": "El resumen debe ser texto.",
  }),
  status: Joi.string().valid("draft", "published", "archived").optional().messages({
    "string.base": "El estado debe ser texto.",
    "any.only": "El estado solo puede ser 'draft', 'published' o 'archived'.",
  }),
  featuredImage: Joi.string().max(255).allow("", null).optional().messages({
    "string.base": "La imagen destacada debe ser texto.",
    "string.max": "La imagen destacada no puede superar 255 caracteres.",
  }),
  publishedAt: Joi.date().iso().allow(null).optional().messages({
    "date.base": "La fecha de publicación no es válida.",
    "date.format": "La fecha de publicación debe estar en formato ISO 8601.",
  }),
  categoryIds: idsUnicos.optional(),
  tagIds: idsUnicos.optional(),
});

const esquemaPaginacion = {
  page: Joi.number().integer().min(1).default(1).messages({
    "number.base": "La página debe ser un número.",
    "number.integer": "La página debe ser un número entero.",
    "number.min": "La página debe ser mayor o igual a 1.",
  }),
  limit: Joi.number().integer().min(1).max(50).default(10).messages({
    "number.base": "El límite debe ser un número.",
    "number.integer": "El límite debe ser un número entero.",
    "number.min": "El límite debe ser mayor o igual a 1.",
    "number.max": "El límite no puede superar 50.",
  }),
};

// Listado público: solo posts publicados, con filtros
const esquemaListadoPublico = Joi.object({
  ...esquemaPaginacion,
  category: Joi.string().max(255),
  tag: Joi.string().max(255),
  search: Joi.string().trim().max(100).messages({
    "string.max": "La búsqueda no puede superar 100 caracteres.",
  }),
});

// Listado de gestión: todos los estados
const esquemaListadoGestion = Joi.object({
  ...esquemaPaginacion,
  status: Joi.string().valid("draft", "published", "archived").messages({
    "any.only": "El estado solo puede ser 'draft', 'published' o 'archived'.",
  }),
});

// ── AUXILIARES ────────────────────────────────────────────────────

// Autor, categorías y etiquetas que acompañan a cada post
const relaciones = {
  user: { select: { id: true, name: true } },
  categories: {
    select: { category: { select: { id: true, name: true, slug: true } } },
  },
  tags: {
    select: { tag: { select: { id: true, name: true, slug: true } } },
  },
};

// Aplana la respuesta: user -> author, y quita la tabla intermedia
function formatearPost(post) {
  const { user, categories, tags, ...resto } = post;
  return {
    ...resto,
    author: user,
    categories: categories.map((c) => c.category),
    tags: tags.map((t) => t.tag),
  };
}

// Un admin gestiona cualquier post; un editor solo los suyos
function puedeGestionar(usuario, post) {
  return usuario.rol === "admin" || post.userId === usuario.id;
}

async function idsExisten(modelo, ids) {
  if (!ids || ids.length === 0) return true;
  const total = await modelo.count({ where: { id: { in: ids } } });
  return total === ids.length;
}

// ── GET ALL (público) ─────────────────────────────────────────────
export async function getPosts(req, res) {
  const { error: joiError, value } = esquemaListadoPublico.validate(req.query, {
    abortEarly: false,
    allowUnknown: true,
  });
  if (joiError) {
    return error(res, "Parámetros inválidos.", 400, joiError.details.map((e) => e.message));
  }

  const { page, limit, category, tag, search } = value;

  const where = { status: "published" };
  if (category) where.categories = { some: { category: { slug: category } } };
  if (tag) where.tags = { some: { tag: { slug: tag } } };
  if (search) {
    where.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { summary: { contains: search, mode: "insensitive" } },
    ];
  }

  try {
    const [total, posts] = await Promise.all([
      prisma.post.count({ where }),
      prisma.post.findMany({
        where,
        omit: { content: true },
        include: relaciones,
        orderBy: [{ publishedAt: "desc" }, { id: "desc" }],
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return success(res, "Posts obtenidos correctamente.", {
      items: posts.map(formatearPost),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getPosts:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── GET BY SLUG (público) ─────────────────────────────────────────
export async function getPostBySlug(req, res) {
  try {
    const post = await prisma.post.findFirst({
      where: { slug: req.params.slug, status: "published" },
      include: relaciones,
    });

    if (!post) return error(res, "Post no encontrado.", 404);

    return success(res, "Post obtenido correctamente.", formatearPost(post));
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getPostBySlug:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── GET ALL (gestión) ─────────────────────────────────────────────
// Admin ve todos los posts; editor solo los suyos. Incluye borradores y archivados.
export async function getManagePosts(req, res) {
  const { error: joiError, value } = esquemaListadoGestion.validate(req.query, {
    abortEarly: false,
    allowUnknown: true,
  });
  if (joiError) {
    return error(res, "Parámetros inválidos.", 400, joiError.details.map((e) => e.message));
  }

  const { page, limit, status } = value;

  const where = {};
  if (req.user.rol !== "admin") where.userId = req.user.id;
  if (status) where.status = status;

  try {
    const [total, posts] = await Promise.all([
      prisma.post.count({ where }),
      prisma.post.findMany({
        where,
        omit: { content: true },
        include: relaciones,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return success(res, "Posts obtenidos correctamente.", {
      items: posts.map(formatearPost),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getManagePosts:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── GET BY ID (gestión) ───────────────────────────────────────────
export async function getPostById(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  try {
    const post = await prisma.post.findUnique({
      where: { id },
      include: relaciones,
    });

    if (!post) return error(res, "Post no encontrado.", 404);

    if (!puedeGestionar(req.user, post))
      return error(res, "No tienes permiso para ver este post.", 403);

    return success(res, "Post obtenido correctamente.", formatearPost(post));
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR getPostById:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── INSERT ────────────────────────────────────────────────────────
// El autor siempre es el usuario del token
export async function insertPost(req, res) {
  // 1. Validar
  const { error: joiError, value } = esquemaPost.validate(req.body ?? {}, {
    abortEarly: false,
  });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  // 2. Si no mandaron slug, se genera a partir del título
  const slug = value.slug ?? slugify(value.title);
  if (!slug) {
    return error(res, "No se pudo generar un slug a partir del título.", 400);
  }

  const categoryIds = value.categoryIds ?? [];
  const tagIds = value.tagIds ?? [];

  try {
    // 3. Verificar que las categorías y etiquetas existen
    if (!(await idsExisten(prisma.category, categoryIds)))
      return error(res, "Alguna de las categorías indicadas no existe.", 404);

    if (!(await idsExisten(prisma.tag, tagIds)))
      return error(res, "Alguna de las etiquetas indicadas no existe.", 404);

    // 4. Si se publica sin fecha, se usa la actual
    const status = value.status ?? "draft";
    let publishedAt = value.publishedAt ?? null;
    if (status === "published" && !publishedAt) publishedAt = new Date();

    // 5. Insertar el post junto con sus relaciones
    const post = await prisma.post.create({
      data: {
        userId: req.user.id,
        title: value.title,
        slug,
        content: value.content,
        summary: value.summary || null,
        status,
        featuredImage: value.featuredImage || null,
        publishedAt,
        categories: { create: categoryIds.map((categoryId) => ({ categoryId })) },
        tags: { create: tagIds.map((tagId) => ({ tagId })) },
      },
    });

    return success(res, "Post creado correctamente.", { id: post.id, slug: post.slug }, 201);
  } catch (err) {
    if (err.code === "P2002")
      return error(res, "Ya existe un post con ese slug.", 409);

    console.error(`[${new Date().toISOString()}] ERROR insertPost:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// Borra el registro de media y el archivo de una imagen destacada que ya no se usa.
// Nunca hace fallar la petición: lo principal ya se guardó.
async function borrarImagenDePost(postId, filePath) {
  try {
    const { count } = await prisma.media.deleteMany({ where: { postId, filePath } });
    if (count > 0) await borrarArchivo(filePath);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR borrarImagenDePost:`, err);
  }
}

// ── UPDATE ────────────────────────────────────────────────────────
// Si no se envían categoryIds o tagIds se conservan las actuales; si se envía [] se quitan todas
export async function updatePost(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  // 1. Validar
  const { error: joiError, value } = esquemaPost.validate(req.body ?? {}, {
    abortEarly: false,
  });
  if (joiError) {
    return error(res, "Datos inválidos.", 400, joiError.details.map((e) => e.message));
  }

  try {
    // 2. Verificar que el post existe y que el usuario puede modificarlo
    const anterior = await prisma.post.findUnique({ where: { id } });
    if (!anterior) return error(res, "Post no encontrado.", 404);

    if (!puedeGestionar(req.user, anterior))
      return error(res, "No tienes permiso para modificar este post.", 403);

    // 3. Verificar que las categorías y etiquetas existen
    if (!(await idsExisten(prisma.category, value.categoryIds)))
      return error(res, "Alguna de las categorías indicadas no existe.", 404);

    if (!(await idsExisten(prisma.tag, value.tagIds)))
      return error(res, "Alguna de las etiquetas indicadas no existe.", 404);

    // 4. Armar los datos — lo que no se envía se conserva
    const status = value.status ?? anterior.status;
    let publishedAt =
      value.publishedAt !== undefined ? value.publishedAt : anterior.publishedAt;
    if (status === "published" && !publishedAt) publishedAt = new Date();

    const data = {
      title: value.title,
      slug: value.slug ?? anterior.slug,
      content: value.content,
      summary: value.summary === undefined ? anterior.summary : value.summary || null,
      status,
      featuredImage:
        value.featuredImage === undefined ? anterior.featuredImage : value.featuredImage || null,
      publishedAt,
    };

    if (value.categoryIds !== undefined) {
      data.categories = {
        deleteMany: {},
        create: value.categoryIds.map((categoryId) => ({ categoryId })),
      };
    }

    if (value.tagIds !== undefined) {
      data.tags = {
        deleteMany: {},
        create: value.tagIds.map((tagId) => ({ tagId })),
      };
    }

    // 5. Actualizar
    await prisma.post.update({ where: { id }, data });
    
    // Si la imagen destacada cambió o se quitó, se borra la anterior (registro y archivo)
    if (anterior.featuredImage && anterior.featuredImage !== data.featuredImage) {
      await borrarImagenDePost(id, anterior.featuredImage);
    }

    return success(res, "Post actualizado correctamente.");
  } catch (err) {
    if (err.code === "P2002")
      return error(res, "Ya existe un post con ese slug.", 409);

    console.error(`[${new Date().toISOString()}] ERROR updatePost:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}

// ── DELETE ────────────────────────────────────────────────────────
// También se eliminan sus vínculos con categorías y etiquetas, y sus registros de media
export async function deletePost(req, res) {
  const id = parseId(req.params.id);
  if (!id) return error(res, "El id debe ser un número entero positivo.", 400);

  try {
    const post = await prisma.post.findUnique({ where: { id } });
    if (!post) return error(res, "Post no encontrado.", 404);

    if (!puedeGestionar(req.user, post))
      return error(res, "No tienes permiso para eliminar este post.", 403);

    //await prisma.post.delete({ where: { id } });
    // Los registros de media se borran en cascada; los archivos hay que borrarlos aparte
    const archivos = await prisma.media.findMany({
      where: { postId: id },
      select: { filePath: true },
    });

    await prisma.post.delete({ where: { id } });
    await Promise.all(archivos.map((archivo) => borrarArchivo(archivo.filePath)));

    return success(res, "Post eliminado correctamente.");
  } catch (err) {
    console.error(`[${new Date().toISOString()}] ERROR deletePost:`, err);
    return error(res, "Error interno del servidor.", 500);
  }
}