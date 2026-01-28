# Kanban

Tablero Kanban simple para practicar Vue + Express + TypeScript.

## Estructura

```
kanban/
├── apps/
│   ├── web/          # Frontend Vue 3 + TypeScript + Tailwind
│   └── api/          # Backend Express + TypeScript + Drizzle
├── docker-compose.yml
└── package.json      # Monorepo config (pnpm)
```

## Setup

```bash
# Levantar PostgreSQL
docker compose up -d

# Instalar dependencias
pnpm install

# Copiar variables de entorno
cp apps/api/.env.example apps/api/.env

# Generar y correr migraciones
pnpm --filter @kanban/api db:generate
pnpm --filter @kanban/api db:migrate

# Desarrollo (ambos)
pnpm dev

# Solo frontend
pnpm dev:web

# Solo backend
pnpm dev:api
```

## URLs

- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- Health check: http://localhost:4000/api/health
- Drizzle Studio: `pnpm --filter @kanban/api db:studio`

## Endpoints API

```
# Auth (Better Auth)
POST   /api/auth/sign-up       → Registro
POST   /api/auth/sign-in       → Login
POST   /api/auth/sign-out      → Logout
GET    /api/auth/session       → Sesión actual

# Kanban
GET    /api/columns            → Columnas con tareas
POST   /api/tasks              → Crear tarea
PATCH  /api/tasks/:id          → Mover tarea
DELETE /api/tasks/:id          → Eliminar tarea
```

## Stack

**Frontend:**
- Vue 3 (Composition API)
- TypeScript
- TanStack Query (server state)
- Pinia (UI state)
- Vue Router
- Tailwind CSS
- Vite
- Better Auth (client)

**Backend:**
- Express
- TypeScript
- Drizzle ORM
- PostgreSQL
- Better Auth
- Helmet (seguridad)
- CORS
- Rate Limiting
- http-errors

## Próximos pasos

1. [ ] Crear vistas de login/registro
2. [ ] Proteger rutas del frontend
3. [ ] Proteger endpoints del backend
4. [ ] Editar tareas
5. [ ] Múltiples tableros por usuario
