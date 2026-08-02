# PendingOS AI

Production-ready SaaS monorepo starter.

**Stack:** Next.js 15 · React · TypeScript · TailwindCSS · shadcn/ui-style components · NestJS · Prisma · PostgreSQL · Supabase (optional) · Docker · pnpm workspaces · Turborepo · ESLint · Prettier · Husky · GitHub Actions.

Architecture: Clean Architecture, SOLID, Repository Pattern, DTO + validation, environment validation.

## Structure

```
pending-os/
├── apps/
│   ├── web/          # Next.js 15 (App Router) frontend
│   └── api/          # NestJS backend (Prisma + PostgreSQL)
├── packages/
│   ├── ui/           # Shared React component library (Button, Card, Input)
│   ├── types/        # Shared TypeScript DTO/types
│   └── config/       # Shared ESLint + tsconfig base
├── docker-compose.yml
├── turbo.json
└── pnpm-workspace.yaml
```

## Prerequisites

- Node.js >= 20
- pnpm >= 9 (`corepack enable`)
- Docker + Docker Compose

## Quick start

```bash
# 1. Install dependencies
pnpm install

# 2. Configure environment
cp .env.example .env
cp .env.example apps/api/.env
cp .env.example apps/web/.env.local

# 3. Start PostgreSQL
docker compose up -d

# 4. Generate client, run migrations, seed
pnpm db:generate
pnpm --filter @pending-os/api prisma:migrate:dev --name init
pnpm db:seed

# 5. Run everything
pnpm dev
```

- Web: http://localhost:3000
- API: http://localhost:4000/api
- Health: http://localhost:4000/api/health

**Seed login:** `admin@pendingos.dev` / `password123`

## Scripts (root)

| Command | Description |
|---|---|
| `pnpm dev` | Run web + api in watch mode (Turborepo) |
| `pnpm build` | Build all apps/packages |
| `pnpm lint` | Lint all workspaces |
| `pnpm typecheck` | Type-check all workspaces |
| `pnpm format` | Prettier write |
| `pnpm db:generate` | Prisma generate |
| `pnpm db:migrate` | Prisma migrate deploy |
| `pnpm db:seed` | Seed database |

## API endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Register + returns JWT |
| POST | `/api/auth/login` | — | Login + returns JWT |
| GET | `/api/users/me` | Bearer | Current user |
| GET | `/api/tasks` | Bearer | List own tasks |
| POST | `/api/tasks` | Bearer | Create task |
| GET | `/api/tasks/:id` | Bearer | Get task |
| PATCH | `/api/tasks/:id` | Bearer | Update task |
| DELETE | `/api/tasks/:id` | Bearer | Delete task |

## Docker (full stack build)

Images are provided for both apps (`apps/api/Dockerfile`, `apps/web/Dockerfile`).
`docker-compose.yml` runs PostgreSQL by default; extend it with the app services
using the provided Dockerfiles for a fully containerized deployment.

## Environment variables

See `.env.example`. Validated at API boot via `class-validator`
(`apps/api/src/config/env.validation.ts`). Supabase keys are optional — the web
Supabase client (`apps/web/src/lib/supabase.ts`) degrades gracefully when unset.

## Architecture notes

- **Repository Pattern:** each domain (`users`, `tasks`) exposes an interface
  (`I*Repository`) bound to a Prisma implementation via a DI token, keeping
  services persistence-agnostic (Dependency Inversion).
- **DTO + Validation:** all inputs validated with `class-validator` and a global
  `ValidationPipe` (whitelist + transform + forbidNonWhitelisted).
- **Auth:** JWT via Passport; `JwtAuthGuard` + `@CurrentUser()` decorator.
- **Shared types:** `@pending-os/types` keeps client/server contracts in sync.

## Quality gates

- ESLint + Prettier across all packages
- Husky pre-commit → `lint-staged`
- GitHub Actions CI: install → generate → lint → typecheck → build (with Postgres service)

## License

MIT
