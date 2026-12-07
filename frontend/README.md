# Frontend · Blog Platform

Aplicación web hecha con **Next.js 16** (App Router y Server Actions), **React 19** y **Tailwind CSS 4**. Muestra el blog público y el panel de administración.

La documentación completa del proyecto está en el [README principal](../README.md).

## Variables de entorno

Copia `.env.example` a `.env.local`:

| Variable | Para qué sirve |
|---|---|
| `API_URL` | Dirección de la API vista desde el servidor de Next |
| `NEXT_PUBLIC_API_URL` | Dirección de la API vista desde el navegador (imágenes y enlaces) |

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en http://localhost:3000 |
| `npm run build` y `npm start` | Compila y sirve la versión de producción |
| `npm test` | Pruebas de componentes y lógica (Vitest) |
| `npm run test:coverage` | Pruebas con informe de cobertura |
| `npm run lint` | ESLint |
| `npm run test:e2e` | Pruebas de extremo a extremo (Playwright); necesitan la aplicación en marcha con los datos de ejemplo |