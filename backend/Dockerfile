# ── Etapa 1: dependencias completas y cliente de Prisma ──────────
# También sirve para correr las migraciones (necesita la CLI de prisma)
FROM node:22-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
COPY prisma.config.ts ./
# generate no se conecta a la BD, pero prisma.config.ts exige que DATABASE_URL exista
RUN DATABASE_URL="postgresql://build:build@localhost:5432/build" npx prisma generate

COPY src ./src

# ── Etapa 2: imagen final, solo dependencias de producción ───────
FROM node:22-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Cliente de Prisma ya generado en la etapa anterior
COPY --from=build /app/node_modules/.prisma ./node_modules/.prisma
COPY src ./src

# Carpeta de subidas, con dueño no-root
RUN mkdir -p uploads && chown -R node:node /app
USER node

EXPOSE 3001

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:3001/api/health || exit 1

CMD ["node", "src/app.js"]