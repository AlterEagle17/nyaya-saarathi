# System Architecture — Nyaya Saarathi

## 1. High-Level Architecture

Nyaya Saarathi is organized as a monorepo with independently deployable frontend and backend services backed by Supabase:

```text
Browser / User
      │
      ▼
Frontend (Next.js App Router on Vercel)
  ├── Public, Auth, Individual, Advocate, Admin UI
  ├── Server Components, Server Actions, Route Handlers
  └── Server-only bridge using AI_SERVICE_SECRET_KEY
      │                            │
      │ (Supabase SSR / JS)        │ (HTTPS + X-AI-Service-Key)
      ▼                            ▼
Supabase Managed Platform     Backend AI Service (FastAPI on Render/Railway)
  ├── PostgreSQL + pgvector     ├── Health & API v1 routers
  ├── Supabase Auth             ├── Document processing (PyMuPDF + Tesseract)
  ├── Row Level Security (RLS)  ├── RAG (ingestion, embeddings, retrieval)
  ├── Storage (private buckets) └── LLM provider integration
  └── Realtime messaging
```

## 2. Frontend Architecture (`frontend/`)

- **Framework:** Next.js 15 App Router with strict TypeScript.
- **Styling:** Tailwind CSS v4 + shadcn/ui configuration + Lucide React.
- **Separation of Concerns:**
  - `src/app/`: Route segments, layouts, and route handlers only.
  - `src/components/`: Reusable UI primitives and layout shells.
  - `src/features/`: Domain-specific UI, state, and orchestration.
  - `src/lib/`: Infrastructure (`supabase/`, `auth/`, `permissions/`, `validations/`, `utils/`).
  - `src/services/`: External/backend communication clients.
  - `src/hooks/`, `src/types/`, `src/constants/`: Shared utilities and definitions.
- **Independent Build:** Self-contained `package.json`, `tsconfig.json`, and `next.config.ts` so Vercel builds directly from `frontend/`.

## 3. Backend Architecture (`backend/`)

- **Framework:** Python 3.11+ with FastAPI and Pydantic v2.
- **Structure:**
  - `app/main.py`: Entry point, CORS, lifespan logging, router registration.
  - `app/core/`: Environment settings (`config.py`), logging (`logging.py`), and service key verification (`security.py`).
  - `app/api/v1/`: Versioned endpoints (`health`, `chat`, `classify`, `document_analysis`, `timeline`).
  - `app/schemas/`: Pydantic request/response models.
  - `app/services/`: Orchestration layer.
  - `app/rag/`: Chunking, embeddings, and `pgvector` retrieval.
  - `app/document_processing/`: PyMuPDF text extraction, Tesseract OCR, and SHA-256 fingerprinting.
- **Independent Deployment:** Dockerfile and `render.yaml` with dynamic `$PORT` binding.

## 4. Supabase Architecture

- **PostgreSQL:** Primary relational store (schema planned in `docs/database-schema.md`).
- **pgvector:** Stores document chunk embeddings for semantic RAG retrieval.
- **Auth:** Manages user identities, email verification, and password resets.
- **Storage:** Private buckets for case files and advocate verification documents.
- **Realtime:** Live delivery of messaging threads and notification updates.

## 5. Authentication

- Browser client (`src/lib/supabase/client.ts`) uses only public anon credentials.
- Server client (`src/lib/supabase/server.ts`) uses `@supabase/ssr` with secure cookies.
- Admin client (`src/lib/supabase/admin.ts`) uses `server-only` and `SUPABASE_SERVICE_ROLE_KEY`.
- Next.js middleware (`src/middleware.ts`) is prepared to refresh sessions once auth is enabled.

## 6. Authorization & Row Level Security (RLS)

- Roles: `individual`, `advocate`, `admin`.
- Roles must be stored in a trusted server-controlled location (not editable by clients).
- Admin role can never be assigned through public registration.
- Advocate verification status defaults to `pending` and requires admin approval.
- Every user-data table created in Supabase must enable RLS with least-privilege policies.

## 7. AI Service Communication

- Browser clients **never** call FastAPI with privileged secrets.
- Next.js server routes/Server Actions authenticate the user, verify permissions, and forward requests to `AI_SERVICE_URL` with the `X-AI-Service-Key` header (`AI_SERVICE_SECRET_KEY`).
- FastAPI verifies the header with constant-time comparison (`secrets.compare_digest`).

## 8. Document Processing Pipeline (Planned)

1. Frontend uploads file directly to private Supabase Storage via authorized flow.
2. Server triggers FastAPI `/api/v1/document-analysis` with document metadata.
3. FastAPI computes SHA-256 fingerprint (`fingerprint.py`), extracts embedded text (`pdf_extractor.py`), and falls back to OCR (`ocr.py`) for scanned pages.
4. Text chunks are embedded (`embeddings.py`) and indexed in `pgvector` (`ingestion.py`).
5. Results are persisted to Supabase for authorized retrieval.

## 9. API Structure

- Frontend API: `/api/v1/*` (Next.js route handlers, starting with `/api/v1/health`).
- Backend AI API: `/api/v1/*` (FastAPI routers: `health`, `chat`, `classify`, `document-analysis`, `timeline`).
- Contract planning lives in `docs/api-contract.md`.

## 10. Storage Strategy

- Public static assets: `frontend/public/` (never private data).
- Private documents (case files, verification docs): Supabase Storage with private buckets and short-lived signed URLs.

## 11. Deployment Topology

- **Vercel:** Builds `frontend/` as root directory (`pnpm build`).
- **Render / Railway:** Builds `backend/` using `backend/Dockerfile` (`render.yaml` provided for Render).
- **Supabase:** Managed cloud database, Auth, Storage, Realtime, and `pgvector`.

## 12. Security Controls

- Zero secrets committed; `.env.example` templates are tracked and real `.env*` files are gitignored.
- `server-only` import guards prevent accidental client bundling of privileged Supabase clients.
- Constant-time secret verification on the backend.
- Strict CORS origin allowlist controlled by `ALLOWED_ORIGINS`.
- Dev-only seed script refuses to run when `NODE_ENV=production`.
