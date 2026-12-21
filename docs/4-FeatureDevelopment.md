# Feature Development Guide — Nyaya Saarathi

## 1. Development Phases

1. **Phase 0 (Current):** Repository initialization, dual-backend scaffolding, configs, and docs.
2. **Phase 1:** Supabase schema migrations, RLS policies, auth flows, and role guards.
3. **Phase 2:** Public website, Individual portal, and Advocate portal core workflows (requests, verification, cases, documents).
4. **Phase 3:** Messaging, notifications, and Admin portal (users, verification queue, audit log).
5. **Phase 4:** AI Service integrations (PyMuPDF, Tesseract OCR, embeddings, `pgvector` RAG, chat, analysis, timeline, AI monitoring).
6. **Phase 5:** Hardening, end-to-end tests, observability, and production deployment.

## 2. Code Organization

- Keep Next.js route files thin; implement domain logic in `frontend/src/features/<domain>/`.
- Keep FastAPI routers thin; place orchestration in `app/services/`, data access in `app/database/repositories/`, and AI pipelines in `app/rag/` or `app/document_processing/`.
- Keep `ai_service` and `database_service` independently installable and testable.

## 3. Component Reuse

- Place generic UI primitives in `src/components/ui/` (shadcn/ui).
- Place shared cross-portal blocks in `src/components/common/`, `layouts/`, `navigation/`, and `forms/`.
- Avoid duplicating UI components across portals.

## 4. Testing Strategy

- **Frontend:** Vitest (`tests/unit/`, `tests/integration/`) and Playwright (`tests/e2e/`).
- **AI Service:** Pytest inside `backend/ai_service/tests/`.
- **Database Service:** Pytest inside `backend/database_service/tests/`.
- Never claim tests passed unless actually executed.

## 5. Integration & Code Review Standards

- Open focused PRs targeting `main`; never commit directly to `main`.
- Update `docs/api-contract.md`, `docs/database-schema.md`, and `backend/shared/` whenever contracts change.
- Require at least one peer review approval before merging.
- Ensure lint, typecheck, build, and relevant tests pass with zero secrets committed.
