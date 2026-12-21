# Feature Development Guide — Nyaya Saarathi

## 1. Development Workflow

1. Pull the latest `main` branch.
2. Create a focused feature or fix branch.
3. Implement changes strictly within the assigned module scope.
4. Add or update unit/integration/E2E tests.
5. Run local checks (lint, typecheck, build, tests).
6. Open a Pull Request (PR) targeting `main`.
7. Address review feedback and merge once approved and green.

## 2. Git Branching Strategy

- `main`: Protected, always deployable. Direct commits are prohibited.
- Branch naming convention:
  - `feature/<scope>` (e.g., `feature/individual-dashboard`, `feature/advocate-portal`, `feature/admin-dashboard`, `feature/ai-service`)
  - `fix/<scope>` (e.g., `fix/auth-validation`)
  - `docs/<scope>` (e.g., `docs/api-contract-chat`)
  - `chore/<scope>` (e.g., `chore/ci-pipeline`)

## 3. Naming Conventions

- **Frontend routes & folders:** `kebab-case` (e.g., `find-advocate/`, `document-analysis/`).
- **React components:** `PascalCase` (e.g., `RequestCard.tsx`).
- **Hooks & utilities:** `camelCase` (`useDebounce.ts`, `formatDate.ts`).
- **Python modules & functions:** `snake_case` (`pdf_extractor.py`, `extract_text_from_pdf`).
- **Pydantic models / classes:** `PascalCase` (`HealthResponse`).
- **Environment variables:** `UPPER_SNAKE_CASE`.

## 4. Coding Standards

- TypeScript strict mode (`strict: true`, `noUncheckedIndexedAccess: true`); avoid `any`.
- Keep route files (`page.tsx`) thin — delegate domain logic to `src/features/*`.
- Never import `src/lib/supabase/admin.ts` or server-only secrets into client components.
- Validate all external inputs on both client and server (Zod on frontend, Pydantic on backend).
- Add clear docstrings/types to public FastAPI functions and routers.

## 5. Frontend Development

- Use `pnpm` inside `frontend/`.
- Reuse primitives from `src/components/ui` (shadcn/ui) and `src/components/common`.
- Coordinate changes to `src/app/layout.tsx`, `src/app/globals.css`, `src/middleware.ts`, and `src/lib/` with the team.

## 6. Backend Development

- Use an isolated Python virtual environment inside `backend/.venv`.
- Keep routers thin (`app/api/v1/*`); place business logic in `app/services/`, RAG in `app/rag/`, and extraction/OCR in `app/document_processing/`.
- Update `backend/requirements.txt` only with necessary, pinned dependencies.

## 7. Database Changes

- Do not make ad-hoc manual changes directly in shared/production Supabase projects without documenting them.
- Plan schema changes in `docs/database-schema.md` first, then create versioned SQL migrations.
- Include RLS policies and indexes with every new table.

## 8. Testing Expectations

- **Frontend unit/integration:** `pnpm test` (Vitest)
- **Frontend E2E:** `pnpm test:e2e` (Playwright)
- **Frontend static checks:** `pnpm lint` and `pnpm typecheck`
- **Backend tests:** `pytest` inside `backend/`

## 9. Pull Requests & Code Reviews

Every PR must include:
- Concise summary of changes and linked task/issue.
- Confirmation that no secrets or `.env` files are included.
- Screenshots for UI changes (desktop and mobile).
- Test results executed locally (never claim untested checks passed).
- At least one peer review approval before merging.

## 10. Definition of Done

A feature is done when:
- It meets PRD requirements and role-based access rules.
- It handles loading, empty, and error states gracefully.
- Server-side validation and RLS/security checks are verified.
- Tests, lint, typecheck, and build succeed.
- Documentation (`docs/api-contract.md`, `docs/database-schema.md`, module READMEs) is updated if contracts changed.
