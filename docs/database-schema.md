# Database Schema Planning — Nyaya Saarathi

> **Status:** Proposed design requirements **not yet implemented**. Do not assume any application tables exist in Supabase yet.

## Infrastructure

- **Database:** Supabase PostgreSQL
- **Vector Extension (Planned):** `pgvector`
- **Authentication:** Supabase Auth (`auth.users`)
- **Object Storage:** Private Supabase Storage buckets (signed URLs)
- **Realtime:** Supabase Realtime channels

## Proposed Entities & Relationships (Not Yet Implemented)

1. **Profiles & Roles** — 1:1 with `auth.users`, storing non-user-editable role (`individual`, `advocate`, `admin`), display name, and locale. *(Prerequisite for syncing `frontend/scripts/seed-demo-users.ts`.)*
2. **Advocate Profiles & Verification Submissions** — 1:1 with advocate profiles; enrollment details, practice areas, courts, languages, availability, and verification status (`pending`, `approved`, `rejected`) reviewed by admins.
3. **Legal Requests** — Owned by an individual; category, urgency, summary, status lifecycle, optional matched advocate reference.
4. **Cases** — Created from accepted legal requests; links individual and verified advocate, milestones, status history, and notes.
5. **Documents & Processing Jobs** — Metadata referencing private Supabase Storage paths, owner, optional case/request link, SHA-256 fingerprint, OCR status, and sharing scope.
6. **Document Chunks & Embeddings (`pgvector`)** — Chunk text, page reference, metadata, and embedding vector linked to source documents for authorized RAG retrieval.
7. **Conversations & Messages** — Linked to requests/cases; Realtime-enabled sender, body, attachment refs, read timestamps.
8. **Notifications** — Recipient user, event type, payload, read state, timestamps.
9. **Audit Logs** — Immutable admin/security event log (actor, action, target, reason, timestamp).

## Mandatory Design Requirements

- Enable Row Level Security (`RLS`) on every application table.
- Deny anon/public access by default except intentionally public legal resources.
- Never allow clients to modify `role` or `verification_status`.
- Track schema changes through versioned SQL migrations before deploying.
