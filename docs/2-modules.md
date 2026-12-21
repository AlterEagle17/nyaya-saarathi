# Module Breakdown — Nyaya Saarathi

## Modules

1. **Public Website** (`frontend/src/app/(public)/`) — Home, About, Services, How It Works, Contact, Resources.
2. **Authentication** (`frontend/src/app/(auth)/`, `frontend/src/features/auth/`, `backend/database_service/app/auth/`) — Supabase Auth flows and trusted server-side role checks.
3. **Individual Portal** (`frontend/src/app/individual/`, `frontend/src/features/individual/`) — Dashboard, Requests, Find Advocate, Documents, Messages, Notifications, Profile, AI tools.
4. **Advocate Portal** (`frontend/src/app/advocate/`, `frontend/src/features/advocate/`) — Dashboard, Incoming Requests, Cases, Documents, Messages, Profile, Professional Verification, Availability, Notifications, AI Workspace.
5. **Admin Portal** (`frontend/src/app/admin/`, `frontend/src/features/admin/`) — Dashboard, Users, Verification Queue, Audit Log, AI Monitoring.
6. **AI Assistant** (`frontend/src/features/ai/`, `backend/ai_service/app/api/v1/chat.py`, `backend/ai_service/app/rag/`) — RAG conversational guidance foundation.
7. **AI Document Analysis** (`backend/ai_service/app/api/v1/{classify,document_analysis,timeline}.py`, `document_processing/`) — PDF extraction (PyMuPDF), OCR (Tesseract), fingerprinting, classification, and timeline extraction.
8. **Document Management** (`frontend/src/features/documents/`, `backend/database_service/app/api/v1/documents.py`) — Private storage paths, signed URLs, and metadata.
9. **Legal Request Management** (`frontend/src/features/legal-requests/`, `backend/database_service/app/api/v1/requests.py`) — Request creation, triage, and advocate assignment.
10. **Case Management** (`frontend/src/features/cases/`, `backend/database_service/app/api/v1/cases.py`) — Accepted matters, milestones, and notes.
11. **Messaging** (`frontend/src/features/messaging/`) — Real-time client–advocate threads via Supabase Realtime.
12. **Notifications** (`frontend/src/features/notifications/`, `backend/database_service/app/api/v1/notifications.py`) — In-app alerts and read tracking.
13. **Resources** (`frontend/src/features/resources/`, `frontend/public/resources/`) — Public legal literacy content.

## Role Access Matrix

| Capability | Public | Individual | Advocate (Unverified) | Advocate (Verified) | Admin |
| --- | :---: | :---: | :---: | :---: | :---: |
| Public Website & Resources | Read | Read | Read | Read | Read |
| Own Profile & Notifications | — | R/W | R/W | R/W | R/W |
| Create / Track Own Requests | — | R/W | — | — | Read |
| Submit Professional Verification | — | — | R/W | Read | — |
| Manage Availability & Accept Requests | — | — | — | R/W | Read |
| Cases & Messaging | — | Own | — | Assigned | Audit |
| Documents | — | Own | Verification | Assigned | Verification |
| AI Assistant / Analysis | — | Own | Limited / TBD | Assigned | Monitor |
| Users / Verification Queue / Audit / AI Monitoring | — | — | — | — | R/W |
