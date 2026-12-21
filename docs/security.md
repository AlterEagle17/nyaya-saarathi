# Security Architecture & Guidelines — Nyaya Saarathi

## 1. Authentication

- Managed exclusively through **Supabase Auth**.
- No manual password comparisons, hardcoded credentials, or authentication bypasses.
- Session refresh and route protection will be enforced server-side via `@supabase/ssr` cookies and Next.js middleware once auth is enabled.

## 2. Authorization & RBAC

- Roles: `individual`, `advocate`, `admin`.
- Public registration may only create `individual` or **unverified** `advocate` accounts (`verification_status = pending`).
- `admin` privileges must never be assignable via public registration or client-writable fields.
- Advocate professional verification approval requires an explicit, logged admin action.

## 3. Supabase Row Level Security (RLS)

- Every future table in Supabase must enable RLS with explicit least-privilege policies.
- Service-role clients bypass RLS and must only be used inside trusted server-side code after authenticating and authorizing the caller.

## 4. Secret Management

- Track only `.env.example` templates; ignore all real `.env`, `.env.local`, and `.env.*.local` files.
- Browser-exposed variables must use `NEXT_PUBLIC_*` and contain zero secrets.
- Server-only secrets: `SUPABASE_SERVICE_ROLE_KEY`, `AI_SERVICE_SECRET_KEY`, `DATABASE_SERVICE_SECRET_KEY`, `LLM_API_KEY`.
- `frontend/src/lib/supabase/admin.ts` and `server.ts` enforce `import "server-only"`.
- `frontend/scripts/seed-demo-users.ts` refuses to run when `NODE_ENV === "production"`.

## 5. Document Access Controls

- Store legal and verification documents exclusively in **private** Supabase Storage buckets (never `frontend/public/`).
- Serve downloads via short-lived signed URLs after verifying ownership or active case assignment.
- Validate file types, sizes, and SHA-256 fingerprints before processing.

## 6. API Security

- Explicit environment-driven CORS allowlists (`ALLOWED_ORIGINS`) in both FastAPI services.
- Server-to-server authentication via `X-AI-Service-Key` and `X-Database-Service-Key` compared with `secrets.compare_digest`.
- Strict input validation using Pydantic v2 (backend) and schema validation (frontend).

## 7. Audit Logging

- Record all admin verification decisions, role changes, sensitive document accesses, and security-relevant events in an immutable audit log.
- Never log secrets, auth tokens, passwords, or raw sensitive legal document contents.

## 8. AI Security & Data Handling

- Enforce authorization scoping during RAG retrieval so users can never retrieve chunks from another user's private documents.
- Treat uploaded document text as untrusted input to mitigate prompt injection.
- Clearly label AI outputs as informational assistance, not formal legal advice.
