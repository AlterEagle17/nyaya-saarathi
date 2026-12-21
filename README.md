# Nyaya Saarathi

Nyaya Saarathi is a legal assistance platform connecting individuals with verified advocates in India. This repository contains the monorepo foundation for the Next.js frontend, Python FastAPI AI service, and shared engineering documentation.

> **Status:** Repository initialization complete. Platform features and final Stitch UI designs have not been implemented yet.

## Technology Stack

| Layer | Technologies | Deployment Target |
| --- | --- | --- |
| **Frontend (`frontend/`)** | Next.js (App Router), TypeScript (strict), Tailwind CSS, shadcn/ui, Lucide React, Supabase JS/SSR, pnpm, Vitest, Playwright | Vercel |
| **Backend (`backend/`)** | Python, FastAPI, Pydantic, PyMuPDF, Tesseract OCR, RAG pipeline, Pytest | Railway / Render |
| **Data & Auth** | Supabase (PostgreSQL, Supabase Auth, Row Level Security, Storage, Realtime, pgvector) | Supabase |
| **Documentation (`docs/`)** | Markdown architecture, PRD, API & schema planning templates, team workflow | GitHub |

## Repository Structure

```text
nyaya-saarathi/
├── frontend/          # Next.js App Router web application (Vercel root)
│   ├── public/        # Static images, icons, and public legal resources
│   ├── scripts/       # Development utility scripts (demo user seeding)
│   ├── src/
│   │   ├── app/       # Routes: (public), (auth), individual, advocate, admin, api/v1
│   │   ├── components/# Shared UI, common, layouts, navigation, forms
│   │   ├── features/  # Domain feature modules
│   │   ├── lib/       # Supabase clients, auth, permissions, validations, utils
│   │   ├── hooks/     # Reusable React hooks
│   │   ├── services/  # API and service communication helpers
│   │   ├── types/     # Shared TypeScript definitions
│   │   └── constants/ # Application constants and enums
│   └── tests/         # Unit, integration, and E2E test suites
├── backend/           # Python FastAPI AI service (Railway/Render root)
│   ├── app/
│   │   ├── api/v1/    # Versioned API routes (health, chat, classify, document_analysis, timeline)
│   │   ├── core/      # Settings, security helpers, logging
│   │   ├── schemas/   # Pydantic request/response schemas
│   │   ├── services/  # Orchestration and business services
│   │   ├── rag/       # Ingestion, retrieval, and embeddings foundations
│   │   ├── document_processing/ # PDF extraction, OCR, and fingerprinting foundations
│   │   └── utils/     # Shared Python helpers
│   └── tests/         # Pytest suite
├── docs/              # Product, architecture, API, database, and team docs
├── .gitignore
├── LICENSE
└── README.md
```

## Prerequisites

- **Node.js** 20+ (LTS recommended)
- **pnpm** 9+
- **Python** 3.11+
- **Supabase** project (for Auth, PostgreSQL, Storage, Realtime, and `pgvector`)
- **Tesseract OCR** system binary (required later when OCR processing is implemented)

## Frontend Setup

```bash
cd frontend
cp .env.example .env.local
pnpm install
pnpm dev
```

Default local URL: `http://localhost:3000`

See [`frontend/README.md`](./frontend/README.md) for frontend scripts, testing, and Vercel configuration.

## Backend Setup

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Default local URLs:
- Health check: `http://localhost:8000/api/v1/health`
- Interactive OpenAPI docs: `http://localhost:8000/docs`

See [`backend/README.md`](./backend/README.md) for backend details and container deployment.

## Environment Configuration

Copy the example files and populate them locally. Never commit real `.env` or `.env.local` files or expose service-role keys/secrets to browser code.

- Frontend: `frontend/.env.example` → `frontend/.env.local`
- Backend: `backend/.env.example` → `backend/.env`

Key variables:
- **Public browser-safe (frontend only):** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Server-only (never `NEXT_PUBLIC_`):** `SUPABASE_SERVICE_ROLE_KEY`, `AI_SERVICE_URL`, `AI_SERVICE_SECRET_KEY`, `LLM_API_KEY`, `DEMO_*`

## Supabase Configuration

1. Create a Supabase project for local/development use.
2. Enable `pgvector` when RAG features are ready.
3. Configure Auth URLs (`http://localhost:3000` and production domain).
4. Review [`docs/database-schema.md`](./docs/database-schema.md) before applying migrations.
5. Configure server-side role storage and Row Level Security (RLS) policies before enabling protected portal access.

## Demo Account Creation (Development Only)

Three temporary development demo accounts are configured via `frontend/.env.local`:

| Role | Default Email | Default Password Placeholder |
| --- | --- | --- |
| `individual` | `individual@example.com` | `ChangeMe_Individual123!` |
| `advocate` | `advocate@example.com` | `ChangeMe_Advocate123!` |
| `admin` | `admin@example.com` | `ChangeMe_Admin123!` |

Run the manual seed script from `frontend/`:

```bash
pnpm seed:demo-users
```

The script refuses to run when `NODE_ENV=production`, reads credentials from environment variables, uses Supabase Auth Admin API server-side, and never grants advocate professional verification approval automatically.

## Development Commands

| Scope | Command | Purpose |
| --- | --- | --- |
| Frontend | `pnpm dev` | Start Next.js dev server |
| Frontend | `pnpm build` | Create production build |
| Frontend | `pnpm typecheck` | Run TypeScript type checks |
| Frontend | `pnpm lint` | Run ESLint |
| Frontend | `pnpm test` | Run Vitest unit/integration tests |
| Frontend | `pnpm test:e2e` | Run Playwright E2E tests |
| Frontend | `pnpm seed:demo-users` | Seed temporary dev demo accounts |
| Backend | `uvicorn app.main:app --reload` | Start FastAPI dev server |
| Backend | `pytest` | Run Pytest suite |

## Deployment

- **Frontend (Vercel):** Set the Vercel Project Root Directory to `frontend/`, framework preset to Next.js, build command `pnpm build`, and configure environment variables in the Vercel dashboard.
- **Backend (Render / Railway):** Deploy `backend/` independently using `backend/Dockerfile` or `backend/render.yaml`. The server binds to `$PORT` (default `8000`) and exposes `/api/v1/health`.

## Documentation

- [Product Requirements Document (`docs/1-PRD.md`)](./docs/1-PRD.md)
- [Module Breakdown (`docs/2-modules.md`)](./docs/2-modules.md)
- [System Architecture (`docs/3-ARCHITECTURE.md`)](./docs/3-ARCHITECTURE.md)
- [Feature Development Guide (`docs/4-FeatureDevelopment.md`)](./docs/4-FeatureDevelopment.md)
- [API Contract Template (`docs/api-contract.md`)](./docs/api-contract.md)
- [Database Schema Planning (`docs/database-schema.md`)](./docs/database-schema.md)
- [Team Workflow (`docs/team-workflow.md`)](./docs/team-workflow.md)

## License

MIT License — see [`LICENSE`](./LICENSE).
