# Database Schema Planning — Nyaya Saarathi

> **Status:** Planning template only. Final tables, columns, foreign keys, indexes, and RLS policies are intentionally **not** defined during repository initialization.

## Platform

- **Database:** Supabase PostgreSQL
- **Extensions Planned:** `pgvector` (for RAG document embeddings)
- **Auth:** Supabase Auth (`auth.users`)
- **Storage:** Private Supabase Storage buckets (signed URLs)

## Planned Domain Areas (To Be Designed)

The final schema will need to support the following domains without prescribing final table names yet:

1. **User Profiles & Roles**
   - Link each user to `auth.users` with role (`individual`, `advocate`, `admin`).
   - Prerequisite for `frontend/scripts/seed-demo-users.ts` sync.
2. **Advocate Verification & Availability**
   - Enrollment details, verification status (`pending`, `approved`, `rejected`), reviewer metadata, consultation hours, practice areas, languages.
3. **Legal Requests & Matching**
   - Intake descriptions, categories, urgency, status lifecycle, assigned advocate reference.
4. **Cases**
   - Accepted matters, participant links, status history, milestones/notes.
5. **Documents & Processing Metadata**
   - Private storage object paths, SHA-256 fingerprint, MIME type, page count, OCR status, sharing scope.
6. **Messaging & Notifications**
   - Conversation threads, messages (Realtime-enabled), read state, in-app notifications.
7. **AI / RAG Storage**
   - Document chunks, embedding vectors (`pgvector`), analysis outputs, citations, timeline events.
8. **Admin Audit Log**
   - Immutable actor, action, target entity, timestamp, and reason records.

## Security & RLS Checklist (For Every Future Table)

- [ ] Enable Row Level Security (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`).
- [ ] Explicitly deny public/anon access unless intentionally public (e.g., published legal resources).
- [ ] Ensure users can only read/write rows they own or are explicitly assigned to.
- [ ] Ensure only verified advocates can accept requests or access assigned case documents.
- [ ] Ensure only trusted server-side admin operations can change `role` or `verification_status`.
- [ ] Keep private Storage bucket policies aligned with table-level access rules.

## Pending Decisions

- Whether roles live in `auth.users.app_metadata`, a dedicated `profiles`/`user_roles` table, or both via a secure trigger/claim hook.
- Vector embedding dimension and index type (`ivfflat` vs `hnsw`).
- Retention/deletion policies for uploaded legal documents and audit logs.
