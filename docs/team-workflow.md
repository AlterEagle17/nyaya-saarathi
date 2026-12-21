# Team Workflow — Three-Developer Collaboration

## Ownership Matrix

| Developer | Primary Scope | Key Directories |
| --- | --- | --- |
| **Member 1** | Individual Portal & Authentication | `frontend/src/app/(auth)/`, `frontend/src/app/individual/`, `frontend/src/features/auth/`, `frontend/src/features/individual/` |
| **Member 2** | Public Website & Advocate Portal | `frontend/src/app/(public)/`, `frontend/src/app/advocate/`, `frontend/src/features/advocate/`, `frontend/src/features/resources/` |
| **Member 3** | Admin Portal, FastAPI Backend & Integration | `frontend/src/app/admin/`, `frontend/src/features/admin/`, `frontend/src/features/ai/`, `backend/` |

## Shared Files (Coordinate Before Editing)

Modifications to the following shared files require quick alignment among all three members before opening a PR:

- `frontend/src/app/layout.tsx` and `frontend/src/app/globals.css`
- `frontend/src/middleware.ts`
- `frontend/src/lib/supabase/*`, `frontend/src/lib/auth/*`, `frontend/src/lib/permissions/*`
- `frontend/src/components/ui/*`, `frontend/src/components/layouts/*`
- `frontend/package.json` and `backend/requirements.txt`
- `docs/api-contract.md` and `docs/database-schema.md`
- Root `.gitignore` and environment example files

## Branching & Pull Requests

1. **Never commit directly to `main`.**
2. Create branches from the latest `main`:
   - `feature/individual-dashboard`
   - `feature/advocate-portal`
   - `feature/admin-dashboard`
   - `feature/ai-service`
   - `fix/auth-validation`
3. Keep PRs small and focused on one task or module.
4. Request review from at least one other member (and from the owner if touching a shared file).
5. Verify tests, lint, typecheck, and build pass before merging.

## Rules for All Members

- Work on feature branches and submit pull requests.
- Never modify another member's owned module without prior coordination.
- Reuse shared components from `src/components/` — avoid duplicating UI primitives.
- Follow naming conventions and coding standards in [`4-FeatureDevelopment.md`](./4-FeatureDevelopment.md).
- Never commit secrets, real `.env` files, or private uploaded documents.
- Test changes locally before requesting review.
- Keep `docs/api-contract.md` and `docs/database-schema.md` synchronized with implementation changes.
