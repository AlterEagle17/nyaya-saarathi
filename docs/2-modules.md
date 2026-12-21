# Module Breakdown — Nyaya Saarathi

This document defines platform modules, responsibilities, cross-module dependencies, and the intended role access matrix.

## Modules

### 1. Public Website (`(public)`)
- Landing page, About, Services, How It Works, Contact, and Public Resources.
- Accessible without authentication; no access to private user/case data.

### 2. Authentication (`(auth)`, `features/auth`, `lib/auth`)
- Supabase Auth login, registration, forgot password, and reset password flows.
- Trusted server-side role resolution (`individual`, `advocate`, `admin`).
- Post-login redirect routing.

### 3. Individual Portal (`/individual`, `features/individual`)
- Dashboard, requests, find-advocate, documents, messages, notifications, profile, settings, and AI tools.

### 4. Advocate Portal (`/advocate`, `features/advocate`)
- Dashboard, incoming-requests, cases, messages, documents, professional-verification, availability, profile, settings, and AI workspace.

### 5. Admin Portal (`/admin`, `features/admin`)
- Dashboard, verification-queue, audit-log, and AI monitoring.

### 6. Legal Requests (`features/legal-requests`)
- Intake creation, categorization, status tracking, and advocate matching requests.

### 7. Case Management (`features/cases`)
- Active case records created from accepted requests, milestones, and shared notes.

### 8. Documents (`features/documents`, `backend/app/document_processing`)
- Secure file uploads/downloads via Supabase Storage, metadata tracking, PDF text extraction (PyMuPDF), OCR (Tesseract), and SHA-256 fingerprinting.

### 9. AI Assistant (`features/ai`, `backend/app/api/v1/chat.py`, `backend/app/rag`)
- RAG-backed conversational assistance with citations and clear non-advice disclaimers.

### 10. AI Document Analysis (`features/ai`, `backend/app/api/v1/document_analysis.py`, `timeline.py`, `classify.py`)
- Automated classification, summarization, key-clause highlights, and chronological timeline extraction.

### 11. Messaging (`features/messaging`)
- Real-time threads between individuals and assigned advocates using Supabase Realtime.

### 12. Resources (`features/resources`, `public/resources`)
- Curated public legal literacy guides and non-confidential downloadable templates.

### 13. Notifications
- In-app notifications for request status updates, messages, verification outcomes, and document processing completion.

## Dependencies

- `Individual`, `Advocate`, and `Admin` portals depend on `Authentication` and `lib/permissions`.
- `Legal Requests` → transitions into `Cases` upon advocate acceptance.
- `AI Assistant` & `AI Document Analysis` depend on `Documents`, `backend/app/rag`, `backend/app/document_processing`, and Supabase `pgvector`.
- `Messaging` depends on active `Requests`/`Cases` membership checks via RLS.
- `Admin Verification Queue` governs whether `Advocate` accounts may accept `Incoming Requests`.

## Role Access Matrix

| Module / Capability | Public | Individual | Advocate (Unverified) | Advocate (Verified) | Admin |
| --- | :---: | :---: | :---: | :---: | :---: |
| Public Website & Resources | Read | Read | Read | Read | Read |
| Authentication Flows | Use | Use | Use | Use | Use |
| Own Profile & Settings | — | R/W | R/W | R/W | R/W |
| Create / Track Own Requests | — | R/W | — | — | Read (audit) |
| Discover Verified Advocates | — | Read | — | — | Read |
| Submit Verification Credentials | — | — | R/W | Read | — |
| Manage Availability | — | — | Draft | R/W | Read |
| Accept Incoming Requests | — | — | — | R/W | — |
| Assigned Cases & Messaging | — | R/W (own) | — | R/W (assigned) | Read (audit) |
| Own / Shared Documents | — | R/W (own) | R/W (verification) | R/W (assigned) | Read (verification) |
| AI Assistant / Doc Analysis | — | Use (own) | Limited / TBD | Use (assigned) | Monitor |
| Verification Queue (Approve/Reject) | — | — | — | — | R/W |
| Audit Log & AI Monitoring | — | — | — | — | Read |
