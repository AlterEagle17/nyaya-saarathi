# Team Workflow — Nyaya Saarathi

## Three-Member Ownership

| Member | Primary Ownership | Key Directories |
| --- | --- | --- |
| **Member 1** | Individual portal, Authentication, Individual workflows | `frontend/src/app/(auth)/`, `frontend/src/app/individual/`, `frontend/src/features/auth/`, `frontend/src/features/individual/` |
| **Member 2** | Public website, Advocate portal, Advocate workflows | `frontend/src/app/(public)/`, `frontend/src/app/advocate/`, `frontend/src/features/advocate/`, `frontend/src/features/resources/` |
| **Member 3** | Admin portal, Backend foundations, AI & database integration, Cross-module integration | `frontend/src/app/admin/`, `frontend/src/features/admin/`, `frontend/src/features/ai/`, `backend/` |

## Git Branch Strategy

- `main` is protected — never commit directly.
- Create feature/fix branches from latest `main`:
  - `feature/individual-dashboard`
  - `feature/advocate-verification`
  - `feature/admin-portal`
  - `feature/ai-service-rag`
  - `feature/database-service-requests`
  - `fix/auth-validation`

## Pull Request & Code Review Workflow

1. Keep PRs small and scoped to one feature or fix.
2. Describe changes, link issues, and attach screenshots for UI updates.
3. Confirm no secrets, `.env` files, or private uploads are included.
4. Report exact test/build checks run (never claim untested checks passed).
5. Obtain at least one peer review approval before merging.

## Shared Component & Contract Coordination

Coordinate before modifying:
- `frontend/src/app/layout.tsx`, `globals.css`, `middleware.ts`
- `frontend/src/components/ui/`, `common/`, `layouts/`
- `frontend/src/lib/supabase/`, `auth/`, `permissions/`
- `frontend/package.json`
- `backend/shared/`, `backend/ai_service/pyproject.toml`, `backend/database_service/pyproject.toml`
- `docs/api-contract.md`, `docs/database-schema.md`, `docs/security.md`

## Integration Responsibilities

Member 3 coordinates end-to-end integration between `frontend/`, `backend/database_service/`, `backend/ai_service/`, and Supabase, ensuring contracts in `backend/shared/` and `docs/api-contract.md` stay synchronized.
