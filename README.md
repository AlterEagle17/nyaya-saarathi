# Nyaya Saarathi

Nyaya Saarathi is an Indian legal assistance platform connecting individuals with verified advocates, supported by structured case workflows, AI-assisted legal guidance, and document analysis.

- **Individual Portal (`/individual/*`)**: 20 implemented Stitch-aligned pages covering Dashboard, 6-step AI Legal Case Preparation (`assistant`, `consultation`, `proof-upload`, `proof-analysis`, `document-draft`, `final-approval`), Documents & Case Folders, Find an Advocate, Legal Requests, Messages, Notifications, Profile, and Settings.
- **Advocate Portal (`/advocate/*`)**: 17 Stitch-aligned screens implemented as demo UI (`Implemented Demo UI` backed by `localStorage` in `src/features/advocate/portal-store.ts`), sharing `AdvocateLayout` / `AdvocateSidebar` and `PortalShell`, covering Dashboard, Professional Verification, Two-Stage Requests (`requests` & `requests/[requestId]`), Messages (`messages` & `messages/[conversationId]`), Active Cases & Case Workspace (including scoped AI Case Assistant, Document Viewer, and Evidence Viewer), My Documents, Public Profile, Availability, Notifications, Settings, and independent AI Legal Workspace (`ai/workspace`).
- **Admin Portal (`/admin/*`)**: 5 route folders (`dashboard`, `verification-queue`, `audit-log`, `ai-monitoring`, and preserved `users`) with `page.tsx` + `page.md` in each, backed by 4 Stitch HTML references in `frontend/stitch-reference/admin/` (`AdminDashboard.html`, `VerificationQueue.html`, `AuditLog.html`, `AIMonitoring.html`).
- Product backend integrations (database schema migrations, production Supabase Auth/Storage/Realtime, and live AI/RAG services) remain pending.

## Main Planned Features

### Authentication Entry Flow

```text
Landing Page
    |
    v
Get Started (/get-started)
    |
    +---- Log In
    |       |
    |       v
    |   Unified Login (/get-started/login)
    |
    +---- New User
            |
            v
       Registration Role Selection (/get-started/register)
            |
            +---- Individual Registration (/get-started/register/individual)
            |
            +---- Advocate Registration (/get-started/register/advocate)
```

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

## Full Folder Structure


## 📁 Project Folder Structure

```text
nyaya-saarathi/
├── backend/
│   ├── ai_service/
│   │   ├── app/
│   │   │   ├── api/
│   │   │   │   ├── v1/
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   ├── chat.py
│   │   │   │   │   ├── classify.py
│   │   │   │   │   ├── document_analysis.py
│   │   │   │   │   ├── health.py
│   │   │   │   │   └── timeline.py
│   │   │   │   └── __init__.py
│   │   │   ├── core/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── config.py
│   │   │   │   ├── logging.py
│   │   │   │   └── security.py
│   │   │   ├── document_processing/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── fingerprinting.py
│   │   │   │   ├── ocr.py
│   │   │   │   └── pdf_extraction.py
│   │   │   ├── rag/
│   │   │   │   ├── embeddings/
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   └── README.md
│   │   │   │   ├── ingestion/
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   └── README.md
│   │   │   │   ├── retrieval/
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   └── README.md
│   │   │   │   └── __init__.py
│   │   │   ├── schemas/
│   │   │   │   ├── __init__.py
│   │   │   │   └── README.md
│   │   │   ├── services/
│   │   │   │   ├── __init__.py
│   │   │   │   └── README.md
│   │   │   ├── utils/
│   │   │   │   ├── __init__.py
│   │   │   │   └── README.md
│   │   │   ├── __init__.py
│   │   │   └── main.py
│   │   ├── tests/
│   │   │   ├── __init__.py
│   │   │   └── test_health.py
│   │   ├── .env.example
│   │   ├── Dockerfile
│   │   ├── pyproject.toml
│   │   └── README.md
│   │
│   ├── database_service/
│   │   ├── app/
│   │   │   ├── api/
│   │   │   │   ├── v1/
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   ├── advocates.py
│   │   │   │   │   ├── cases.py
│   │   │   │   │   ├── documents.py
│   │   │   │   │   ├── health.py
│   │   │   │   │   ├── notifications.py
│   │   │   │   │   ├── requests.py
│   │   │   │   │   └── users.py
│   │   │   │   └── __init__.py
│   │   │   ├── auth/
│   │   │   │   ├── __init__.py
│   │   │   │   └── README.md
│   │   │   ├── core/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── config.py
│   │   │   │   ├── logging.py
│   │   │   │   └── security.py
│   │   │   ├── database/
│   │   │   │   ├── repositories/
│   │   │   │   │   ├── __init__.py
│   │   │   │   │   └── README.md
│   │   │   │   ├── __init__.py
│   │   │   │   ├── queries.py
│   │   │   │   └── supabase.py
│   │   │   ├── schemas/
│   │   │   │   ├── __init__.py
│   │   │   │   └── README.md
│   │   │   ├── services/
│   │   │   │   ├── __init__.py
│   │   │   │   └── README.md
│   │   │   ├── utils/
│   │   │   │   ├── __init__.py
│   │   │   │   └── README.md
│   │   │   ├── __init__.py
│   │   │   └── main.py
│   │   ├── tests/
│   │   │   ├── __init__.py
│   │   │   └── test_health.py
│   │   ├── .env.example
│   │   ├── Dockerfile
│   │   ├── pyproject.toml
│   │   └── README.md
│   │
│   └── shared/
│       ├── contracts/
│       │   ├── api-conventions.md
│       │   └── README.md
│       ├── schemas/
│       │   ├── common-responses.md
│       │   └── README.md
│       └── README.md
│
├── docs/
│   ├── 1-PRD.md
│   ├── 2-modules.md
│   ├── 3-ARCHITECTURE.md
│   ├── 4-FeatureDevelopment.md
│   ├── api-contract.md
│   ├── database-schema.md
│   ├── security.md
│   └── team-workflow.md
│
├── frontend/
│   ├── public/
│   │   ├── icons/
│   │   │   └── README.md
│   │   ├── images/
│   │   │   ├── landing/
│   │   │   │   └── hero-judicial-pillars.png
│   │   │   └── README.md
│   │   └── resources/
│   │       └── README.md
│   │
│   ├── scripts/
│   │   └── seed-demo-users.ts
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── forgot-password/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── get-started/
│   │   │   │   │   ├── login/
│   │   │   │   │   │   ├── page.md
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── register/
│   │   │   │   │   │   ├── advocate/
│   │   │   │   │   │   │   ├── page.md
│   │   │   │   │   │   │   └── page.tsx
│   │   │   │   │   │   ├── individual/
│   │   │   │   │   │   │   ├── page.md
│   │   │   │   │   │   │   └── page.tsx
│   │   │   │   │   │   ├── page.md
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── reset-password/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   │
│   │   │   ├── (public)/
│   │   │   │   ├── about/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── contact/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── how-it-works/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── resources/
│   │   │   │   │   ├── [id]/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── search/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── unavailable/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── viewer/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── services/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── admin/
│   │   │   │   ├── ai-monitoring/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── audit-log/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── dashboard/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── users/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── verification-queue/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   │
│   │   │   ├── advocate/
│   │   │   │   ├── ai/
│   │   │   │   │   └── workspace/
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── availability/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── cases/
│   │   │   │   │   ├── [caseId]/
│   │   │   │   │   │   ├── documents/
│   │   │   │   │   │   │   └── [documentId]/
│   │   │   │   │   │   │       └── page.tsx
│   │   │   │   │   │   ├── evidence/
│   │   │   │   │   │   │   └── [evidenceId]/
│   │   │   │   │   │   │       └── page.tsx
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── dashboard/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── documents/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── messages/
│   │   │   │   │   ├── [conversationId]/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── notifications/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── profile/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── requests/
│   │   │   │   │   ├── [requestId]/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── settings/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── verification/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   │
│   │   │   ├── individual/
│   │   │   │   ├── ai/
│   │   │   │   │   ├── assistant/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── consultation/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── proof-upload/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── proof-analysis/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── document-draft/
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   └── final-approval/
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── dashboard/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── documents/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── find-advocate/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── messages/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── notifications/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── profile/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── requests/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── settings/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   │
│   │   │   ├── api/
│   │   │   │   └── v1/
│   │   │   │       └── health/
│   │   │   │           └── route.ts
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── not-found.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── ConfirmDialog.tsx
│   │   │   │   ├── EmptyState.tsx
│   │   │   │   ├── LoadingState.tsx
│   │   │   │   ├── Logo.tsx
│   │   │   │   ├── PageHeader.tsx
│   │   │   │   ├── README.md
│   │   │   │   └── StatusBadge.tsx
│   │   │   ├── forms/
│   │   │   │   └── README.md
│   │   │   ├── layouts/
│   │   │   │   ├── AdminLayout.tsx
│   │   │   │   ├── AdvocateLayout.tsx
│   │   │   │   ├── IndividualLayout.tsx
│   │   │   │   ├── PortalShell.tsx
│   │   │   │   ├── PublicLayout.tsx
│   │   │   │   └── README.md
│   │   │   ├── navigation/
│   │   │   │   ├── AdminSidebar.tsx
│   │   │   │   ├── AdvocateSidebar.tsx
│   │   │   │   ├── GuestAiChatbot.tsx
│   │   │   │   ├── IndividualSidebar.tsx
│   │   │   │   ├── PortalNavList.tsx
│   │   │   │   ├── PublicFooter.tsx
│   │   │   │   ├── PublicNavbar.tsx
│   │   │   │   └── README.md
│   │   │   └── ui/
│   │   │       ├── badge.tsx
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── dialog.tsx
│   │   │       ├── input.tsx
│   │   │       ├── README.md
│   │   │       ├── select.tsx
│   │   │       ├── tabs.tsx
│   │   │       └── textarea.tsx
│   │   │
│   │   ├── constants/
│   │   │   └── README.md
│   │   ├── features/
│   │   │   ├── admin/
│   │   │   │   ├── mock-data.ts
│   │   │   │   └── README.md
│   │   │   ├── advocate/
│   │   │   │   ├── ai-case-assistant/
│   │   │   │   ├── ai-legal-workspace/
│   │   │   │   ├── availability/
│   │   │   │   ├── cases/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── documents/
│   │   │   │   ├── evidence/
│   │   │   │   ├── messages/
│   │   │   │   ├── notifications/
│   │   │   │   ├── profile/
│   │   │   │   ├── requests/
│   │   │   │   ├── settings/
│   │   │   │   ├── verification/
│   │   │   │   ├── mock-data.ts
│   │   │   │   └── README.md
│   │   │   ├── ai/
│   │   │   │   └── README.md
│   │   │   ├── auth/
│   │   │   │   └── README.md
│   │   │   ├── cases/
│   │   │   │   └── README.md
│   │   │   ├── documents/
│   │   │   │   └── README.md
│   │   │   ├── individual/
│   │   │   │   ├── mock-data.ts
│   │   │   │   └── README.md
│   │   │   ├── legal-requests/
│   │   │   │   └── README.md
│   │   │   ├── messaging/
│   │   │   │   └── README.md
│   │   │   ├── notifications/
│   │   │   │   └── README.md
│   │   │   └── resources/
│   │   │       ├── mock-data.ts
│   │   │       └── README.md
│   │   ├── hooks/
│   │   │   └── README.md
│   │   ├── lib/
│   │   │   ├── auth/
│   │   │   │   └── README.md
│   │   │   ├── permissions/
│   │   │   │   └── README.md
│   │   │   ├── supabase/
│   │   │   │   ├── admin.ts
│   │   │   │   ├── client.ts
│   │   │   │   └── server.ts
│   │   │   ├── utils/
│   │   │   │   ├── cn.ts
│   │   │   │   └── README.md
│   │   │   └── validations/
│   │   │       └── README.md
│   │   ├── services/
│   │   │   └── README.md
│   │   ├── types/
│   │   │   └── README.md
│   │   └── middleware.ts
│   │
│   ├── tests/
│   │   ├── e2e/
│   │   │   └── README.md
│   │   ├── integration/
│   │   │   └── README.md
│   │   └── unit/
│   │       └── README.md
│   │
│   ├── .env.example
│   ├── .gitignore
│   ├── components.json
│   ├── eslint.config.mjs
│   ├── next-env.d.ts
│   ├── next.config.ts
│   ├── package.json
│   ├── playwright.config.ts
│   ├── pnpm-lock.yaml
│   ├── postcss.config.mjs
│   ├── README.md
│   ├── tsconfig.json
│   └── vitest.config.ts
│
├── .gitignore
├── LICENSE
└── README.md
```

---

## Git Collaboration Workflow

1. Never commit directly to `main`.
2. Branch from latest `main` (`feature/<scope>`, `fix/<scope>`, `docs/<scope>`).
3. Open focused pull requests targeting `main` with peer review.
4. Coordinate changes to shared files and API contracts before editing.

## License

MIT License — see [`LICENSE`](./LICENSE).
