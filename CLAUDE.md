# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development (both apps)
pnpm dev

# Individual apps
pnpm dev:web          # Vue frontend on :3000
pnpm dev:api          # Express backend on :4000

# Build & lint
pnpm build
pnpm lint

# Database (from root)
pnpm --filter @kanban/api db:generate   # Generate migrations
pnpm --filter @kanban/api db:migrate    # Run migrations
pnpm --filter @kanban/api db:studio     # Drizzle Studio GUI
```

## Architecture

pnpm monorepo with two apps:
- `apps/web` - Vue 3 + Vite + TanStack Query + Pinia
- `apps/api` - Express + Drizzle ORM + Better Auth

### Frontend (`@kanban/web`)

- **Composables** (`src/composables/`): `useBoard()` wraps TanStack Query for server state; `useAuth()` wraps Better Auth client
- **Pinia store**: UI-only state (selected task, modals) - server state lives in TanStack Query
- **API client** (`src/api/`): fetch wrapper with `ApiError` class
- **Auth**: Better Auth client in `src/lib/auth.ts`, route guards in router

### Backend (`@kanban/api`)

- **Routes** (`src/routes/`): Express routers per feature (columns, tasks)
- **Schema** (`src/db/schema.ts`): Drizzle schema with auth tables + domain tables (columns, tasks)
- **Auth** (`src/lib/auth.ts`): Better Auth with Drizzle adapter
- **Middleware** (`src/middleware/`): error handler, 404 handler

### Data Flow

Frontend proxies `/api` → `localhost:4000` (configured in vite.config.ts). Auth session checked via Better Auth, domain data fetched through REST endpoints with TanStack Query caching.

## Conventions

- Path alias `@/*` → `src/*` in both apps
- DTOs defined in `src/types/` (both apps have matching interfaces)
- Spanish language for comments and UI text
