# Nyaya Saarathi

Nyaya Saarathi is an Indian legal assistance platform connecting individuals with verified advocates, supported by structured case workflows, AI-assisted legal guidance, and document analysis.

> **Status:** Repository initialization foundation complete. Product features, Stitch UI migrations, database schema migrations, production authentication, and live AI/RAG integrations have not been implemented yet.

## Main Planned Features

1. Public Website (overview, services, how it works, contact, legal resources)
2. Individual Portal (legal requests, advocate discovery, documents, messages, notifications, AI tools)
3. Advocate Portal (incoming requests, cases, documents, messages, professional verification, availability, AI workspace)
4. Admin Portal (users, advocate verification queue, audit log, AI monitoring)
5. AI Legal Assistant and Workspace (RAG foundation)
6. AI Document Analysis and Processing (PyMuPDF, Tesseract OCR, fingerprinting)
7. Legal Resource Management
8. Real-time Communication and Notifications
9. Independent Database & Business API Service
10. Supabase Managed Database Infrastructure (PostgreSQL, Auth, RLS, Storage, Realtime, `pgvector`)

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend (`frontend/`)** | Next.js (App Router), TypeScript (strict), Tailwind CSS, shadcn/ui, Lucide React, Supabase JS/SSR, pnpm, Vitest, Playwright |
| **AI Service (`backend/ai_service/`)** | Python, FastAPI, Pydantic, RAG architecture, Embeddings, PyMuPDF, Tesseract OCR, `pgvector`, Pytest |
| **Database Service (`backend/database_service/`)** | Python, FastAPI, Pydantic, Supabase Python SDK, PostgreSQL (via Supabase), Pytest |
| **Infrastructure** | Supabase, Vercel, Railway / Render, GitHub |

## System Architecture

```text
                 FRONTEND (Next.js)
                         |
           -----------------------------
           |                           |
           v                           v
DATABASE & BUSINESS API           AI SERVICE
  (backend/database_service)      (backend/ai_service)
           |                           |
           v                           v
        SUPABASE <----------------- SUPABASE
   (PostgreSQL, Auth, RLS, Storage, Realtime, pgvector)
```

Both backend services are independently configured, tested, containerized, and deployable.

## Repository Structure

```text
nyaya-saarathi/
├── frontend/
│   ├── public/            # Static images, icons, and public resources
│   ├── scripts/           # Development-only demo user seeding script
│   ├── src/
│   │   ├── app/           # (public), (auth), individual, advocate, admin, api/v1
│   │   ├── components/    # ui, common, layouts, navigation, forms
│   │   ├── features/      # auth, individual, advocate, admin, legal-requests, cases, documents, messaging, notifications, resources, ai
│   │   ├── lib/           # supabase, auth, permissions, validations, utils
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── constants/
│   └── tests/             # unit, integration, e2e
├── backend/
│   ├── ai_service/        # Independent FastAPI AI & document processing service
│   ├── database_service/  # Independent FastAPI Database & Business API service
│   └── shared/            # Shared contracts, response conventions, and docs
├── docs/                  # PRD, modules, architecture, dev guide, API contract, DB schema, security, team workflow
├── .gitignore
├── LICENSE
└── README.md
```

## Development Prerequisites

- **Node.js** 20+ (LTS) and **pnpm** 9+
- **Python** 3.11+
- **Supabase** project (Auth, PostgreSQL, Storage, Realtime, `pgvector`)
- **Tesseract OCR** system binary (required when OCR processing is implemented)
- **Docker** (optional, for containerized backend runs)

## Independent Startup Instructions

### 1. Frontend (Next.js)

```bash
cd frontend
cp .env.example .env.local
pnpm install
pnpm dev
```

Default URL: `http://localhost:3000` (health check: `/api/v1/health`).

### 2. AI Service (FastAPI)

```bash
cd backend/ai_service
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS / Linux:      source .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

Default URL: `http://localhost:8001` (health check: `/api/v1/health`, docs: `/docs`).

### 3. Database & Business API Service (FastAPI)

```bash
cd backend/database_service
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS / Linux:      source .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8002
```

Default URL: `http://localhost:8002` (health check: `/api/v1/health`, docs: `/docs`).

## Environment Configuration

Copy each `.env.example` template locally and fill in values from your Supabase project and local secrets. **Never commit real `.env` or `.env.local` files.**

- `frontend/.env.example` → `frontend/.env.local`
- `backend/ai_service/.env.example` → `backend/ai_service/.env`
- `backend/database_service/.env.example` → `backend/database_service/.env`

Browser-exposed variables are strictly limited to `NEXT_PUBLIC_*`. Keep `SUPABASE_SERVICE_ROLE_KEY`, `AI_SERVICE_SECRET_KEY`, `DATABASE_SERVICE_SECRET_KEY`, and `LLM_API_KEY` server-only.

## Testing Commands

| Scope | Commands |
| --- | --- |
| Frontend | `cd frontend && pnpm typecheck && pnpm lint && pnpm build && pnpm test && pnpm test:e2e` |
| AI Service | `cd backend/ai_service && pytest` |
| Database Service | `cd backend/database_service && pytest` |

## Documentation

- [1-PRD.md](./docs/1-PRD.md) — Product requirements
- [2-modules.md](./docs/2-modules.md) — Module breakdown and role matrix
- [3-ARCHITECTURE.md](./docs/3-ARCHITECTURE.md) — Dual-service system architecture
- [4-FeatureDevelopment.md](./docs/4-FeatureDevelopment.md) — Development phases & standards
- [api-contract.md](./docs/api-contract.md) — Planned & implemented API conventions
- [database-schema.md](./docs/database-schema.md) — Proposed Supabase schema & RLS planning
- [security.md](./docs/security.md) — Security, auth, RBAC, secrets, and AI safety
- [team-workflow.md](./docs/team-workflow.md) — Three-member team collaboration & Git workflow

## Git Collaboration Workflow

1. Never commit directly to `main`.
2. Branch from latest `main` (`feature/<scope>`, `fix/<scope>`, `docs/<scope>`).
3. Open focused pull requests targeting `main` with peer review.
4. Coordinate changes to shared files and API contracts before editing.

## License

MIT License — see [`LICENSE`](./LICENSE).
