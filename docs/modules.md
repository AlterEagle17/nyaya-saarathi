# Nyaya Saarathi – Project Modules

**Document Version:** 1.0  
**Status:** Draft  
**Project:** Nyaya Saarathi  
**Last Updated:** December 2026

---

## 1. Introduction

Nyaya Saarathi is divided into multiple functional modules to maintain a modular, scalable, and maintainable application structure.

Each module handles a specific responsibility within the platform. These modules work together to provide legal information, advocate discovery, legal assistance request management, communication, and AI-powered assistance.

## 2. Module Overview

The project is organized into the following major modules:

1. Public Website Module
2. Authentication and Registration Module
3. Individual Module
4. Advocate Module
5. Legal Assistance Request Module
6. Advocate Discovery Module
7. AI Legal Assistant Module
8. Document Management Module
9. Messaging Module
10. Notification Module
11. Admin and Verification Module (Proposed)
12. Database and Security Module

---

## 3. Public Website Module

**Purpose:** Provide information about Nyaya Saarathi to visitors.

### Pages
- Home
- About Us
- Services
- How It Works
- Resources
- Contact Us

### Responsibilities
- Display platform information.
- Explain services and features.
- Provide public legal resources.
- Provide navigation to login and registration.
- Support responsive website layouts.

**Access:** Guest, Individual, Advocate.

---

## 4. Authentication and Registration Module

**Purpose:** Manage the Get Started entry flow, user registration, unified login, logout, and authentication.

### Route Hierarchy (`src/app/(auth)/`)
- `/get-started` — Selection page (Log In vs. New User)
- `/get-started/login` — Unified Animated Login (Individual default & Advocate)
- `/get-started/register` — Registration Role Selection
- `/get-started/register/individual` — Individual Registration
- `/get-started/register/advocate` — Advocate Registration
- `/forgot-password`, `/reset-password` — Password recovery

All `(auth)` routes share `src/app/(auth)/layout.tsx` (light Ivory navbar, no footer).

### Responsibilities
- Validate registration information.
- Authenticate users.
- Maintain user sessions.
- Identify user roles.
- Protect authenticated routes.

**Technology:** Supabase Auth.

**Access:** Guest, Individual, Advocate.

---

## 5. Individual Module

**Purpose:** Provide individuals with the features required to access legal assistance.

### Features
- Individual dashboard.
- Dual AI Legal Case Preparation (`Custom Case` free-form intake & `Predefined Case` category-specific guided questionnaire converging into Proof Upload, AI Case Analysis with user-controlled Verify & Refine, Case Draft, and Final Approval).
- Profile management.
- Legal assistance requests.
- Advocate discovery.
- Messaging.
- Document management.
- Notifications.
- Settings.

### Responsibilities
- Display individual dashboard information.
- Allow individuals to submit legal assistance requests.
- Allow users to track request status.
- Provide access to relevant conversations.
- Manage individual profile information.

**Access:** Authenticated Individual.

---

## 6. Advocate Module

**Purpose:** Allow advocates to manage professional verification, incoming requests, formal cases, documents, schedules, and AI-assisted legal work.

### Screens (17 Stitch References)

| No. | Screen | Route | Responsibility |
|---|---|---|---|
| 01 | Advocate Dashboard | `/advocate/dashboard` | Summary metrics, verification status, recent requests, active cases, and quick actions. |
| 02 | Professional Verification | `/advocate/verification` | Bar Council enrollment details, document upload, and verification status. |
| 03 | Incoming Requests | `/advocate/requests` | Search, filter, and track Stage 1 incoming legal assistance requests. |
| 04 | Incoming Request Details | `/advocate/requests/[requestId]` | Review request context, shared Case Document, and accept/reject Stage 1 conversation or Stage 2 formal case. |
| 05 | Messages Inbox | `/advocate/messages` | List of Stage 1 and Stage 2 client conversations with unread indicators. |
| 06 | Message Conversation | `/advocate/messages/[conversationId]` | Direct communication thread with an individual client linked to a request or case. |
| 07 | My Cases | `/advocate/cases` | Listing of formally accepted Stage 2 active and closed cases. |
| 08 | Case Workspace | `/advocate/cases/[caseId]` | Central workspace for one active case, including case documents, evidence, notes, and AI Case Assistant access. |
| 09 | Case Document Viewer | `/advocate/cases/[caseId]/documents/[documentId]` | Read-only viewer for the client-approved Case Document and case filings. |
| 10 | Evidence Viewer | `/advocate/cases/[caseId]/evidence/[evidenceId]` | Viewer for original supporting evidence files and OCR/AI metadata. |
| 11 | AI Case Assistant | `/advocate/cases/[caseId]` (integrated) | Case-scoped AI assistant using authorized case documents and evidence for summaries, inconsistencies, and drafting. |
| 12 | Case Documents (Workspace Tab) | `/advocate/cases/[caseId]` | Case-scoped document list, previews, and drafts inside each Stage 2 Case Workspace. |
| 13 | My Public Profile | `/advocate/profile` | Manage public advocate profile, practice areas, courts, languages, and bio. |
| 14 | Availability & Schedule | `/advocate/availability` | Configure consultation availability slots, modes, and upcoming schedule. |
| 15 | Notifications | `/advocate/notifications` | Alerts for new requests, client messages, case updates, and verification status. |
| 16 | Settings | `/advocate/settings` | Account security, notification preferences, privacy controls, and display settings. |
| 17 | AI Legal Workspace | `/advocate/ai/workspace` | Independent general Indian legal research and drafting assistant (separate from client cases). |

### Two-Stage Workflow & AI Separation
- **Stage 1 (Conversation Acceptance):** Accepting a conversation enables messaging and preliminary review without creating an active case.
- **Stage 2 (Formal Case Acceptance):** Only after separate formal acceptance is an Active Case Workspace created.
- **AI Case Assistant vs. AI Legal Workspace:** Case-scoped AI operates strictly on authorized case files; AI Legal Workspace is independent for general legal research.

**Access:** Authenticated Advocate.

---

## 7. Legal Assistance Request Module

**Purpose:** Manage legal assistance requests between individuals and advocates.

### Features
- Request creation.
- Request details.
- Request listing.
- Request review.
- Accept or reject requests.
- Request status tracking.

### Proposed Workflow

1. Individual creates a request.
2. Request details are stored in the database.
3. Suitable advocates can access the request according to the platform's matching and visibility rules.
4. Advocate reviews the request.
5. Advocate accepts or rejects it.
6. Individual receives the updated status.
7. Authorized participants can continue communication.

### Responsibilities
- Validate request information.
- Store request details.
- Manage request status.
- Enforce access permissions.
- Maintain request history where supported.

---

## 8. Advocate Discovery Module

**Purpose:** Help individuals find advocates based on relevant professional information.

### Features
- Advocate listing.
- Advocate profile viewing.
- Search.
- Filtering.
- Practice-area information.
- Professional details.

### Responsibilities
- Retrieve advocate profile information.
- Support search and filtering.
- Display relevant advocate details.
- Provide a pathway to submit legal assistance requests.

---

## 9. AI Legal Assistant Module

**Purpose:** Provide AI-powered general legal information to users.

### Features
- Text-based chatbot.
- Conversational interaction.
- Context-aware responses where supported.
- Legal information retrieval using RAG.
- Authenticated document sharing and processing (Proposed).
- Guest chatbot access with limitations.

### Responsibilities
- Receive user questions.
- Retrieve relevant legal information where available.
- Generate understandable responses.
- Handle unsupported questions appropriately.
- Avoid fabricated legal information and citations.
- Encourage professional legal consultation for important decisions.

### Technology
- Python.
- FastAPI.
- Pydantic.
- Retrieval-Augmented Generation (RAG).
- Supabase pgvector.

**Important:** The AI assistant provides general legal information and does not replace a qualified advocate.

---

## 10. Document Management Module

**Purpose:** Manage legal documents uploaded by authorized users.

### Features
- Document upload.
- Document listing.
- Document viewing or downloading.
- Request-related document association.
- Secure document access.

### Responsibilities
- Validate uploaded files.
- Store documents securely.
- Associate documents with authorized users or requests.
- Enforce access permissions.

### Technology
- Supabase Storage.
- PyMuPDF.
- Tesseract OCR.

---

## 11. Messaging Module

**Purpose:** Support communication between individuals and advocates.

### Features
- Conversation management.
- Send and receive messages.
- Conversation history.
- Access-controlled communication.

### Responsibilities
- Store messages.
- Retrieve conversation history.
- Restrict conversations to authorized participants.
- Support real-time updates where implemented.

**Technology:** Supabase and Supabase Realtime.

---

## 12. Notification Module

**Purpose:** Inform users about important platform activities.

### Proposed Notifications
- New legal assistance request.
- Request accepted or rejected.
- Request status updates.
- New messages.
- Relevant platform updates.

### Responsibilities
- Generate notifications for supported events.
- Associate notifications with users.
- Display notifications.
- Maintain read/unread status where implemented.

---

## 13. Admin Governance Module

**Purpose:** Support platform governance, Bar Council advocate verification, AI compliance monitoring, audit logging, and user role oversight.

### Admin Routes (`src/app/admin/`)

| Route | Implementation | Responsibilities |
|---|---|---|
| `/admin/dashboard` | `src/app/admin/dashboard/page.tsx` | Operations KPIs, priority verification overview, and AI compliance summary. |
| `/admin/verification-queue` | `src/app/admin/verification-queue/page.tsx` | Review Bar Council credentials and approve/reject advocate applications. |
| `/admin/audit-log` | `src/app/admin/audit-log/page.tsx` | Search and inspect chronological consent, stage transition, and verification events. |
| `/admin/ai-monitoring` | `src/app/admin/ai-monitoring/page.tsx` | Track disclaimer enforcement, fact attribution rates, and guardrail alerts. |
| `/admin/users` | *(Preserved existing module)* | Search and filter registered `individual`, `advocate`, and `admin` accounts. |

Each route folder contains `page.tsx` (route implementation) and `page.md` (route specification), wrapped by `src/app/admin/layout.tsx` (`AdminLayout` + `AdminSidebar`).

---

## 14. Database and Security Module

**Purpose:** Manage data storage, access control, and application security.

### Responsibilities
- Store user information.
- Store advocate profiles.
- Store legal assistance requests.
- Store messages and notifications.
- Manage document metadata.
- Enforce data access policies.
- Protect sensitive information.

### Technology
- Supabase PostgreSQL.
- Supabase Auth.
- Row Level Security (RLS).
- Supabase Storage.
- Supabase pgvector.

---

## 15. Module Interaction

The modules interact to provide complete user workflows.

### Individual Request Workflow

1. Authentication Module verifies the individual.
2. Individual Module provides dashboard access.
3. Advocate Discovery Module helps identify advocates.
4. Legal Assistance Request Module creates and manages the request.
5. Advocate Module provides request review functionality.
6. Notification Module communicates relevant status changes.
7. Messaging Module supports communication.
8. Document Management Module handles related documents.

### AI Assistant Workflow

1. User opens the AI assistant.
2. AI Legal Assistant Module receives the question.
3. AI service retrieves relevant information where supported.
4. AI service generates a response.
5. Response is displayed in the chatbot interface.

### High-Level Module Relationship

```text
                  NYAYA SAARATHI
                         |
          +--------------+--------------+
          |              |              |
     Public Website  Authentication  AI Assistant
                         |
                Role-Based Access
                         |
              +----------+----------+
              |                     |
        Individual Module     Advocate Module
              |                     |
              +----------+----------+
                         |
              Legal Request Module
                         |
          +--------------+--------------+
          |              |              |
     Messaging      Documents      Notifications
          |              |              |
          +--------------+--------------+
                         |
                Database & Security
```

---

## 16. Module Dependencies

| Module | Main Dependency |
|---|---|
| Public Website | Frontend components |
| Authentication | Supabase Auth |
| Individual | Authentication, Database |
| Advocate | Authentication, Database |
| Legal Assistance Request | Individual, Advocate, Database |
| Advocate Discovery | Advocate profiles, Database |
| AI Legal Assistant | FastAPI, RAG, pgvector |
| Document Management | Supabase Storage |
| Messaging | Database, Supabase Realtime |
| Notification | Database, application events |
| Admin and Verification | Authentication, Database |
| Database and Security | Supabase services |

---

## 17. Conclusion

The modular structure of Nyaya Saarathi separates platform responsibilities into manageable components.

Each module has a defined purpose and interacts with other modules through appropriate application interfaces and services.

This structure supports easier development, testing, maintenance, and future expansion.

**End of Project Modules Document**


---

## Private Admin Authentication Module (`/admin`)

- **Admin Login Route (`/admin`):** Renders `AdminLoginForm` (`src/components/auth/AdminLoginForm.tsx`) for unauthenticated visitors; redirects verified Admins to `/admin/dashboard` and non-admin roles to their own portal.
- **API Endpoints:**
  - `POST /api/admin/login` — Authenticates with Supabase Auth and enforces `app_metadata.role === "admin"`.
  - `POST /api/admin/logout` — Calls `supabase.auth.signOut()` and returns `/admin`.
- **Protected Routes:** `/admin/dashboard`, `/admin/users`, `/admin/verification-queue`, `/admin/audit-log`, `/admin/ai-monitoring` (guarded in `src/middleware.ts` and `src/app/admin/layout.tsx`).
- **Provisioning:** Server-only CLI script `frontend/scripts/provision-admin.ts` (never exposed to browser code or public registration).
