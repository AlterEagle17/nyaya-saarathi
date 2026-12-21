# Nyaya Saarathi — Frontend

Independent Next.js (App Router) application for Nyaya Saarathi, deployable on **Vercel** with `frontend/` set as the project root directory.

## Setup

```bash
cd frontend
cp .env.example .env.local
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start Next.js dev server |
| `pnpm build` | Build production bundle |
| `pnpm start` | Serve production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript strict type checking |
| `pnpm test` | Run Vitest unit/integration tests |
| `pnpm test:e2e` | Run Playwright E2E tests |
| `pnpm seed:demo-users` | Manually seed dev-only demo accounts (requires `.env.local`) |

## Service Integration

- **Supabase:** Public browser client (`src/lib/supabase/client.ts`), SSR cookie server client (`src/lib/supabase/server.ts`), and `server-only` admin client (`src/lib/supabase/admin.ts`).
- **Database Service:** `NEXT_PUBLIC_DATABASE_API_URL` (server-side secret: `DATABASE_SERVICE_SECRET_KEY`).
- **AI Service:** `NEXT_PUBLIC_AI_SERVICE_URL` (server-side secret: `AI_SERVICE_SECRET_KEY`).

Never expose `SUPABASE_SERVICE_ROLE_KEY`, `AI_SERVICE_SECRET_KEY`, or `DATABASE_SERVICE_SECRET_KEY` to browser code.

## Lockfile Note

Run `pnpm install` locally once Node.js and pnpm are installed to generate and commit `pnpm-lock.yaml`.
