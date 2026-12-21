# Nyaya Saarathi — Frontend

Independent Next.js (App Router) application for Nyaya Saarathi, deployable directly on **Vercel** with `frontend/` set as the project root directory.

## Stack

- Next.js 15 (App Router)
- TypeScript (`strict: true`)
- Tailwind CSS v4
- shadcn/ui configuration (`components.json`)
- Lucide React icons
- Supabase JS & `@supabase/ssr`
- Vitest (unit/integration) & Playwright (E2E)
- Package manager: `pnpm`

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
| `pnpm dev` | Start local development server |
| `pnpm build` | Build production bundle |
| `pnpm start` | Serve production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `pnpm test` | Run Vitest tests |
| `pnpm test:watch` | Run Vitest in watch mode |
| `pnpm test:e2e` | Run Playwright E2E tests |
| `pnpm seed:demo-users` | Manually seed dev-only demo accounts (requires `.env.local`) |

## Vercel Deployment

- **Root Directory:** `frontend`
- **Framework Preset:** Next.js
- **Install Command:** `pnpm install`
- **Build Command:** `pnpm build`
- **Environment Variables:** Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `AI_SERVICE_URL`, and `AI_SERVICE_SECRET_KEY` in the Vercel project settings. Do **not** set demo passwords in production.

## Architecture Notes

- `src/app/` contains App Router routes separated into `(public)`, `(auth)`, `individual`, `advocate`, `admin`, and `api/v1`.
- `src/lib/supabase/admin.ts` imports `server-only` and must never be imported from client components.
- No business features or Stitch HTML designs are implemented yet.
