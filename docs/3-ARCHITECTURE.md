# System Architecture — Nyaya Saarathi

## 1. Overall System Architecture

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

## 2. Frontend Architecture (`frontend/`)

- **Framework:** Next.js 15 App Router, strict TypeScript, Tailwind CSS v4, shadcn/ui, Lucide React.
- **Layering:**
  - `src/app/` — Route segments (`(public)`, `(auth)`, `individual`, `advocate`, `admin`, `api/v1`) and layouts.
  - `src/components/` — Reusable UI primitives, common elements, layouts, navigation, forms.
  - `src/features/` — Domain modules.
  - `src/lib/` — Supabase clients, auth, permissions, validations, utils.
  - `src/hooks/`, `src/services/`, `src/types/`, `src/constants/`.
- **Deployment Target:** Vercel (root directory: `frontend/`).

## 3. AI Service Architecture (`backend/ai_service/`)

- Independent FastAPI application (`pyproject.toml`, `Dockerfile`, `.env.example`, `tests/`).
- Handles planned AI chat, classification, document analysis, timeline generation, RAG (`ingestion/`, `retrieval/`, `embeddings/`), and document processing (`pdf_extraction.py`, `ocr.py`, `fingerprinting.py`).
- Default local port: `8001`.

## 4. Database & Business API Architecture (`backend/database_service/`)

- Independent FastAPI application (`pyproject.toml`, `Dockerfile`, `.env.example`, `tests/`).
- Handles business workflows and Supabase operations (`users`, `advocates`, `requests`, `cases`, `documents`, `notifications`).
- Includes `app/database/supabase.py` client factory and planned `repositories/` and `auth/` layers.
- **No separate PostgreSQL server** — Supabase is the managed database.
- Default local port: `8002`.

## 5. Shared Backend Conventions (`backend/shared/`)

- Holds cross-service documentation for API conventions (`contracts/`) and common JSON response/error shapes (`schemas/`).
- Zero Python import coupling between `ai_service` and `database_service`, preserving independent deployment.

## 6. Supabase Integration

- **PostgreSQL + `pgvector`:** Relational data and planned vector embeddings.
- **Auth:** User identities, sessions, email recovery.
- **RLS:** Mandatory row-level authorization on every user-data table.
- **Storage:** Private buckets for case files and verification documents using signed URLs.
- **Realtime:** Messaging threads and notification updates.

## 7. Service Communication

- **Frontend → Database Service:** User/advocate profiles, requests, cases, document metadata, notifications.
- **Frontend → AI Service:** Chat, document analysis, case preparation, classification.
- **Database Service → Supabase:** PostgreSQL, auth verification, storage metadata.
- **AI Service → Supabase:** Authorized document retrieval, vector search, AI metadata persistence.
- All server-to-server calls authenticate with dedicated headers (`X-Database-Service-Key`, `X-AI-Service-Key`) validated via constant-time comparison.

## 8. Security Boundaries

- Browser code receives only `NEXT_PUBLIC_*` environment variables.
- `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_SERVICE_SECRET_KEY`, `AI_SERVICE_SECRET_KEY`, and `LLM_API_KEY` remain strictly server-side.
- `frontend/src/lib/supabase/admin.ts` and `server.ts` are guarded by `server-only`.

## 9. Deployment Architecture

- **Frontend:** Vercel (`frontend/`).
- **AI Service:** Railway or Render (`backend/ai_service/Dockerfile`).
- **Database Service:** Railway or Render (`backend/database_service/Dockerfile`).
- **Database / Auth / Storage / Realtime / Vector:** Supabase.
