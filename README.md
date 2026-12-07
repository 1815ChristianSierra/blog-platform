<div align="center">

<img src="docs/banner.svg" alt="Blog Platform" width="100%">

<br>

**Un blog completo construido como se hacen los proyectos hoy:** monolito modular, API documentada, pruebas automáticas en tres niveles, contenedores, observabilidad y un pipeline de integración y despliegue continuo.

<br>

[![Quality Gate](https://sonarcloud.io/api/project_badges/measure?project=1815ChristianSierra_blog-platform&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=1815ChristianSierra_blog-platform)
[![Cobertura](https://sonarcloud.io/api/project_badges/measure?project=1815ChristianSierra_blog-platform&metric=coverage)](https://sonarcloud.io/summary/new_code?id=1815ChristianSierra_blog-platform)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-green.svg)](LICENSE)

![Node.js](https://img.shields.io/badge/Node.js-22-5FA04E?logo=nodedotjs&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![Jenkins](https://img.shields.io/badge/CI%2FCD-Jenkins-D24939?logo=jenkins&logoColor=white)

[Inicio rápido](#-inicio-rápido) ·
[Arquitectura](#-arquitectura) ·
[API](#-api) ·
[Pruebas](#-pruebas) ·
[CI/CD](#-cicd) ·
[Observabilidad](#-observabilidad)

</div>

---

## ✨ Qué incluye

<table>
<tr>
<td width="50%" valign="top">

### 📰 Para los lectores
- Portada con **búsqueda**, filtro por **categoría** y **etiqueta**, y **paginación**.
- Página de cada artículo con su autor, categorías y etiquetas.
- **Registro** e inicio de sesión.
- **Comentarios** en cada artículo para quien tenga sesión.

</td>
<td width="50%" valign="top">

### ✍️ Para editores y administradores
- **Panel** para crear, editar y eliminar artículos, con paginación.
- **Imagen destacada**: se sube, se cambia o se quita, sin dejar archivos huérfanos.
- **Categorías y etiquetas** administradas desde el panel; eliminarlas es solo del `admin`.
- **Usuarios**: el `admin` crea, edita y elimina cuentas y cambia su rol.
- **Moderación**: un comentario lo elimina su autor, el dueño del artículo o un `admin`.
- Confirmación de borrado con un diálogo propio.
- Roles `admin`, `editor` y `user`: un editor solo gestiona lo suyo.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🛡️ Seguridad
- Contraseñas con **bcrypt**, sesión con **JWT** de 8 horas y **una sola sesión por usuario**.
- **Helmet**, **CORS** restringido y **límite de peticiones** (más estricto en login y registro).
- Validación de todos los datos con **Joi**.
- Subida de archivos con tipos y tamaño limitados y nombres aleatorios.

</td>
<td width="50%" valign="top">

### 🚦 Calidad y operación
- Pruebas **unitarias, de integración y de extremo a extremo**.
- Análisis con **SonarQube Cloud** y Quality Gate.
- Pipeline en **Jenkins** con despliegue automático a staging.
- Métricas con **Prometheus** y panel en **Grafana**; pruebas de carga con **k6**.

</td>
</tr>
</table>

---

## 🏗 Arquitectura

```mermaid
flowchart LR
  U(["👤 Navegador"])
  F["Next.js 16<br/>Frontend · :3000"]
  B["Express 5<br/>API REST · :3001"]
  D[("PostgreSQL 16")]
  V[("Volumen<br/>uploads")]
  P["Prometheus<br/>:9090"]
  G["Grafana<br/>:3002"]

  U -->|páginas| F
  F -->|"Server Actions<br/>y datos"| B
  U -.->|"imágenes /uploads"| B
  B -->|Prisma 7| D
  B --> V
  P -->|"/metrics"| B
  G --> P
```

Es un **monolito modular**: la API se divide por módulos (`auth`, `users`, `posts`, `categories`, `tags`, `media`, `comments`) con sus rutas y controladores, y el frontend renderiza en el servidor y habla con la API a través de Server Actions.

<details>
<summary><b>🧱 Tecnologías</b></summary>

<br>

| Capa | Tecnología |
|---|---|
| Frontend | Next.js 16 (App Router, Server Actions), React 19, Tailwind CSS 4 |
| Backend | Node.js 22, Express 5, Joi, JWT, bcryptjs, Helmet, Multer, Swagger |
| Base de datos | PostgreSQL 16 con Prisma 7 (adaptador `pg`) y migraciones |
| Pruebas | Vitest, Supertest, Testing Library, Playwright, k6 |
| Calidad | ESLint, SonarQube Cloud |
| Contenedores | Docker y Docker Compose |
| CI/CD | Jenkins (configurado con JCasC) |
| Observabilidad | prom-client, Prometheus, Grafana |

</details>

<details>
<summary><b>🗃 Modelo de datos</b></summary>

<br>

```mermaid
erDiagram
  USERS ||--o{ POSTS : escribe
  POSTS ||--o{ POST_CATEGORIES : tiene
  CATEGORIES ||--o{ POST_CATEGORIES : agrupa
  POSTS ||--o{ POST_TAGS : tiene
  TAGS ||--o{ POST_TAGS : etiqueta
  POSTS ||--o{ MEDIA : adjunta
  USERS ||--o{ COMMENTS : escribe
  POSTS ||--o{ COMMENTS : recibe

  USERS {
    int id PK
    string email UK
    enum role "admin, editor, user"
  }
  POSTS {
    int id PK
    string slug UK
    enum status "draft, published, archived"
    string featured_image
    datetime published_at
  }
  CATEGORIES {
    int id PK
    string slug UK
  }
  TAGS {
    int id PK
    string slug UK
  }
  MEDIA {
    int id PK
    string file_path
    enum file_type "image, video, document"
  }
  COMMENTS {
    int id PK
    string content
  }
```

</details>

---

## 🚀 Inicio rápido

**Requisitos:** [Docker Desktop](https://www.docker.com/products/docker-desktop/) y [Node.js 22](https://nodejs.org/) (Node solo hace falta para cargar los datos de ejemplo y para correr las pruebas).

**1. Clona el repositorio**

```bash
git clone https://github.com/1815ChristianSierra/blog-platform.git
cd blog-platform
```

**2. Crea tu archivo de variables**

```bash
# Windows (cmd)
copy .env.example .env

# macOS / Linux
cp .env.example .env
```

Abre `.env` y cambia **`POSTGRES_PASSWORD`** y **`JWT_SECRET`** por valores propios.

**3. Levanta todo**

```bash
docker compose up -d --build
```

Compose crea la base de datos, aplica las migraciones y arranca la API y el frontend.

**4. (Opcional) Carga datos de ejemplo**

```bash
cd backend
copy .env.example .env      # en macOS / Linux: cp .env.example .env
npm install
npm run seed
```

Antes de sembrar, edita `backend/.env` para que la contraseña de `DATABASE_URL` sea la misma que pusiste en `POSTGRES_PASSWORD`. El seeder crea usuarios, categorías, etiquetas y 50 artículos, y se puede repetir sin duplicar datos.

**5. Abre la aplicación**

| Servicio | Dirección |
|---|---|
| 🌐 Blog | http://localhost:3000 |
| 🔧 API | http://localhost:3001 |
| 📖 Documentación Swagger | http://localhost:3001/api-docs |
| ❤️ Salud de la API | http://localhost:3001/api/health |

### 👥 Cuentas de ejemplo

Todas usan la contraseña `Password123!`. Son solo para desarrollo: no las uses en un entorno real.

| Correo | Rol | Puede |
|---|---|---|
| `admin@example.com` | `admin` | Todo, incluida la gestión de usuarios |
| `anderson@example.com` | `admin` | Todo |
| `ashleigh.batz@example.net` | `editor` | Gestionar sus propios artículos y crear o editar categorías y etiquetas |
| `lector.e2e@example.com` | `user` | Leer; no entra al panel |

> 💡 Solo se permite **una sesión por usuario**. Si intentas entrar con una cuenta que ya tiene sesión abierta, la API responde `409`. Cierra la sesión anterior primero.

<details>
<summary><b>💻 Desarrollo sin Docker para la aplicación</b></summary>

<br>

Deja solo la base de datos en Docker y corre la API y el frontend desde tu equipo:

```bash
docker compose up -d postgres
```

**Backend** (puerto 3001):

```bash
cd backend
copy .env.example .env      # ajusta DATABASE_URL y JWT_SECRET
npm install
npx prisma migrate deploy
npm run dev
```

**Frontend** (puerto 3000), en otra terminal:

```bash
cd frontend
copy .env.example .env.local
npm install
npm run dev
```

</details>

---

## 🧪 Pruebas

| Nivel | Herramienta | Comando | Necesita |
|---|---|---|---|
| Backend: unitarias e integración | Vitest + Supertest | `npm test` en `backend/` | PostgreSQL encendido |
| Frontend: componentes y lógica | Vitest + Testing Library | `npm test` en `frontend/` | Nada |
| Calidad de código del frontend | ESLint | `npm run lint` en `frontend/` | Nada |
| Extremo a extremo | Playwright | `npm run test:e2e` en `frontend/` | La aplicación en marcha con datos de ejemplo |
| Humo, carga y estrés | k6 | `scripts\k6.cmd smoke` (o `load`, `stress`) | Backend en marcha |

- Las pruebas del backend usan su propia base, `blog_test`, creada y migrada automáticamente; **nunca tocan tu base de desarrollo**.
- La cobertura se genera con `npm run test:coverage` en cada proyecto.
- Los escenarios de **k6** están en [`k6/`](k6) y comprueban umbrales: errores bajo 1 % y p95 de latencia bajo 500 ms en la prueba de humo.

---

## 🔌 API

La documentación interactiva está en **http://localhost:3001/api-docs**. Todas las respuestas siguen el mismo formato:

```json
{ "success": true, "message": "Posts obtenidos correctamente.", "data": { } }
```

Los listados de artículos y de comentarios devuelven `data.items` y `data.pagination` (`page`, `limit`, `total`, `totalPages`); los de categorías y etiquetas devuelven la lista completa en `data`.

| Recurso | Endpoints | Acceso |
|---|---|---|
| **Auth** | `POST /auth/register` · `POST /auth/login` · `POST /auth/logout` | Público (logout requiere token) |
| **Posts** | `GET /posts` · `GET /posts/slug/:slug` | Público (solo publicados; filtros `category`, `tag`, `search`, `page`, `limit`) |
| | `GET /posts/manage` · `GET /posts/:id` · `POST /posts` · `PUT /posts/:id` · `DELETE /posts/:id` | `admin`, `editor` (un editor solo ve y modifica lo suyo) |
| **Categorías** | `GET /categories` · `GET /categories/:id` | Público |
| | `POST` · `PUT` | `admin`, `editor` |
| | `DELETE` | `admin` |
| **Etiquetas** | `GET /tags` · `GET /tags/:id` | Público |
| | `POST` · `PUT` | `admin`, `editor` |
| | `DELETE` | `admin` |
| **Comentarios** | `GET /posts/:postId/comments` | Público (solo artículos publicados; `page`, `limit`) |
| | `POST /posts/:postId/comments` | Cualquier usuario con sesión |
| | `DELETE /comments/:id` | Su autor, el dueño del artículo o `admin` |
| **Media** | `GET /media` · `GET /media/:id` · `POST /media` · `DELETE /media/:id` | `admin`, `editor` |
| **Usuarios** | `GET /users/me` | Cualquier usuario con sesión |
| | `GET` · `POST` · `PUT` · `DELETE /users` | `admin` |
| **Sistema** | `GET /api/health` · `GET /metrics` · `GET /uploads/*` | Público |

`POST /media` recibe un formulario `multipart` con el campo `file` y, opcionalmente, `postId`. Acepta JPG, PNG, WEBP, GIF, MP4, WEBM y PDF de hasta 8 MB.

---

## 🔐 Seguridad

- **Autenticación:** JWT firmado con `JWT_SECRET`, vigencia de 8 horas y una sola sesión activa por usuario.
- **Contraseñas:** cifradas con bcrypt; nunca se devuelven en las respuestas.
- **Autorización por rol** en cada ruta y comprobación de propiedad: un editor no puede tocar los artículos ni los archivos de otro.
- **Cabeceras y CORS:** Helmet activo, `x-powered-by` desactivado y CORS limitado al origen del frontend (`CORS_ORIGIN`).
- **Límite de peticiones:** 1000 cada 15 minutos por IP en general, y 20 intentos fallidos cada 15 minutos en login y registro.
- **Validación:** todos los datos de entrada pasan por esquemas Joi con mensajes claros.
- **Comentarios:** máximo 1000 caracteres, se muestran siempre como texto (nunca como HTML) y de su autor solo se expone el nombre, no el correo.
- **Archivos subidos:** solo tipos permitidos, máximo 8 MB y nombre generado al azar (nunca el original). Si una operación falla, el archivo se borra para no dejar basura.
- **Sin secretos en el repositorio:** las claves viven en `.env`, que está en `.gitignore`.

---

## 📈 Observabilidad

El backend expone métricas en `/metrics` (peticiones por ruta y código, latencia, memoria, CPU, retraso del event loop). Prometheus las recoge cada 15 segundos y Grafana las muestra en el tablero **Backend del blog**, que ya viene cargado.

```bash
docker compose -f docker-compose.yml -f docker-compose.monitoring.yml up -d
```

| Servicio | Dirección | Acceso |
|---|---|---|
| Prometheus | http://localhost:9090 | Sin login |
| Grafana | http://localhost:3002 | `admin` / `admin` (cámbiala con `GRAFANA_ADMIN_PASSWORD` en `.env`) |

Las imágenes están fijadas a una versión concreta (`prom/prometheus` y `grafana/grafana`), de modo que un `pull` no cambie el comportamiento sin que lo decidas.

Para ver el tablero con tráfico real, ejecuta una prueba de carga mientras lo miras:

```bash
scripts\k6.cmd load
```

> Si quieres exigirle más al backend, [`docker-compose.loadtest.yml`](docker-compose.loadtest.yml) quita el límite de peticiones. Úsalo **solo** para pruebas de carga.

---

## 🔁 CI/CD

### Flujo de ramas

```mermaid
flowchart LR
  A["feature/*"] -->|"Pull Request"| B["dev"]
  B -->|"Pull Request"| C["qa"]
  C -->|"Pull Request"| D["main"]
  C -.->|"despliegue automático"| S(["🧪 Staging"])
```

Cada cambio nace en una rama `feature/*`, entra a `dev` por Pull Request y se promueve a `qa` y `main` del mismo modo, siempre con **merge commit**. Un Pull Request solo se puede fusionar con el check `continuous-integration/jenkins/pr-head` en verde.

### Pipeline de Jenkins

```mermaid
flowchart LR
  A["Dependencias"] --> B["Lint"] --> C["Pruebas<br/>backend"] --> D["Pruebas<br/>frontend"] --> E["SonarQube<br/>Cloud"] --> F["Imágenes<br/>Docker"]
  F --> G{"¿rama qa?"}
  G -->|sí| H["Desplegar<br/>staging"] --> I["E2E<br/>Playwright"] --> J["k6<br/>humo"]
  G -->|no| K(["Fin"])
```

| Etapa | Qué hace |
|---|---|
| Dependencias | Instala backend y frontend en paralelo |
| Lint del frontend | ESLint |
| Pruebas del backend | Corre Vitest contra un PostgreSQL desechable creado para ese build |
| Pruebas del frontend | Corre Vitest |
| SonarQube Cloud | Análisis y Quality Gate (se omite en Pull Requests) |
| Imágenes Docker | Construye las imágenes con la misma definición que se despliega |
| Staging (solo `qa`) | Despliega, ejecuta los E2E en un navegador real y una prueba de humo con k6 |

Los reportes de las pruebas se publican en Jenkins y se limpia el espacio de trabajo al terminar.

<details>
<summary><b>⚙️ Levantar tu propio Jenkins</b></summary>

<br>

El repositorio incluye un Jenkins listo para usar, configurado con *Jenkins Configuration as Code* en [`docker/jenkins/`](docker/jenkins):

```bash
docker compose -f docker-compose.yml -f docker-compose.jenkins.yml up -d --build jenkins
```

Entra en http://localhost:8081 con `admin` / `admin` (cámbiala con `JENKINS_ADMIN_PASSWORD`). Después crea estas credenciales en Jenkins:

| ID | Tipo | Contenido |
|---|---|---|
| `sonar-token` | Secret text | Token de SonarQube Cloud |
| `env-staging` | Secret file | Tu archivo `.env.staging` |
| `github-token` | Usuario y contraseña | Token de GitHub con permisos `public_repo` y `repo:status` |

> ⚠️ Este Jenkins monta el socket de Docker del equipo: es para **uso local**.

</details>

<details>
<summary><b>🧪 Entorno de staging</b></summary>

<br>

Staging es una copia aislada del proyecto (`blog-staging`) con su propia base de datos, que se rellena sola con los datos de ejemplo. Escucha en el puerto **3100** (web) y **3101** (API). Se configura con un archivo `.env.staging` con las mismas variables que `.env` y, opcionalmente, estas dos:

```env
STAGING_WEB_URL=http://localhost:3100
STAGING_API_URL=http://localhost:3101
```

Para levantarlo a mano:

```bash
docker compose --env-file .env.staging -f docker-compose.yml -f docker-compose.staging.yml up -d --build
```

</details>

### Calidad con SonarQube Cloud

El análisis (`sonar-project.properties`) cubre `backend/src` y `frontend/src`, usa la cobertura de ambos proyectos y **hace fallar el build si no se cumple el Quality Gate**. Para correrlo en tu equipo:

```bash
set SONAR_TOKEN=tu_token
scripts\sonar.cmd
```

---

## 🗂 Estructura del proyecto

```text
blog-platform/
├── backend/                  API REST
│   ├── prisma/               Esquema, migraciones y seeder
│   ├── src/
│   │   ├── config/           Prisma, métricas, Swagger y carpeta de subidas
│   │   ├── middlewares/      Autenticación y autorización por rol
│   │   ├── modules/          auth · users · posts · categories · tags · media · comments
│   │   └── utils/            Respuestas, ids, slugs, sesiones y archivos
│   └── tests/                Unitarias e integración
├── frontend/                 Aplicación Next.js
│   ├── e2e/                  Pruebas de extremo a extremo (Playwright)
│   ├── src/
│   │   ├── app/              Páginas: portada, artículo, login, registro y panel
│   │   ├── components/       Header, filtros, tarjetas, paginación y formulario
│   │   └── lib/              Acceso a la API, sesión y utilidades
│   └── tests/                Pruebas de componentes y lógica
├── docker/                   Jenkins, Prometheus y Grafana
├── k6/                       Pruebas de humo, carga y estrés
├── scripts/                  Atajos para k6 y SonarQube
├── Jenkinsfile               Pipeline de CI/CD
└── docker-compose*.yml       Desarrollo, monitoreo, staging, Jenkins y carga
```

---

## 🗺 Próximos pasos

- [ ] Verificación de correo electrónico.
- [ ] Pruebas unitarias para las páginas y Server Actions del frontend.
- [ ] Optimización de imágenes con `next/image`.
- [ ] Proxy inverso con HTTPS y `/metrics` solo accesible desde la red interna.
- [ ] Prometheus y Grafana también en staging.

---

## 📄 Licencia

Distribuido bajo la licencia **MIT**. Consulta el archivo [LICENSE](LICENSE).

<div align="center">

Hecho con dedicación por **Christian Sierra** · [@1815ChristianSierra](https://github.com/1815ChristianSierra)

</div>