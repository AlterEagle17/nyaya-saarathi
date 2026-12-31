# Product Requirements Document (PRD)

## Project Name: Nyaya Saarathi

**Project Type:** AI-Powered Legal Assistance Platform  
**Target Market:** India  
**Document Version:** 1.0  
**Status:** Draft  
**Last Updated:** December 2026

---

## 1. Project Overview

Nyaya Saarathi is an AI-powered legal assistance platform designed to make legal information and advocate discovery more accessible to people in India.

The platform aims to connect individuals who need legal assistance with advocates while providing an AI-based assistant for general legal information.

Users can explore legal resources, understand basic legal procedures, submit legal assistance requests, discover advocates, and communicate through the platform.

Nyaya Saarathi is intended to simplify the initial legal assistance process through a user-friendly digital platform.

## 2. Problem Statement

Many individuals face difficulties when trying to access legal assistance.

Some common challenges include:

- Difficulty finding suitable advocates.
- Lack of awareness about basic legal procedures.
- Difficulty understanding legal terminology and information.
- Limited access to organized legal resources.
- Challenges in communicating with advocates.
- Difficulty managing legal documents and requests.

Nyaya Saarathi aims to address these challenges through a centralized platform that combines legal information, advocate discovery, and digital communication.

## 3. Project Vision

To build an accessible and user-friendly digital platform that helps individuals understand general legal information and connect with suitable legal professionals.

## 4. Project Objectives

- Provide accessible general legal information.
- Help individuals discover advocates.
- Enable individuals to submit legal assistance requests.
- Provide an AI-powered legal information assistant.
- Support communication between individuals and advocates.
- Provide a centralized space for managing legal requests and documents.
- Maintain user privacy and secure access to information.
- Deliver a simple, responsive, and accessible user experience.

## 5. Target Users

### 5.1 Individual Users

Individuals who need general legal information or want to connect with advocates.

**Requirements:**
- Register and log in.
- Explore legal resources.
- Interact with the AI assistant.
- Search and view advocate profiles.
- Submit legal assistance requests.
- Communicate with advocates.
- Manage documents and profile information.

### 5.2 Advocates

Legal professionals who want to receive and manage legal assistance requests through the platform.

**Requirements:**
- Register and log in as an advocate.
- Create and manage a professional profile.
- Provide professional and practice-related information.
- Receive and review legal assistance requests.
- Accept or reject requests.
- Communicate with individuals.
- Manage documents and request status.
- Manage availability and profile information.

### 5.3 Guest Users

Visitors who access the platform without creating an account.

**Requirements:**
- View public website pages.
- Explore available legal resources.
- Access the guest AI assistant, subject to its limitations.
- Navigate to registration and login pages.

## 6. User Roles and Access

| Feature | Guest | Individual | Advocate |
|---|---|---|---|
| View public website | Yes | Yes | Yes |
| View public resources | Yes | Yes | Yes |
| Use guest chatbot | Yes | Yes | Yes |
| Upload evidence/documents | No | Yes | Yes |
| Search advocates | Limited/Public | Yes | Yes |
| Submit legal request | No | Yes | No |
| Receive legal requests | No | No | Yes |
| Manage requests | No | Yes | Yes |
| Access dashboard | No | Yes | Yes |
| Manage profile | No | Yes | Yes |
| Authenticated messaging | No | Yes | Yes |

*Exact permissions and access restrictions must be finalized during implementation.*

## 7. Functional Requirements

### 7.1 Public Website

The platform should provide the following public pages:

- Home
- About Us
- Services
- How It Works
- Resources
- Contact Us

**Expected functionality:**
- Display platform information.
- Explain available services.
- Provide navigation between public pages.
- Display login and registration options.
- Provide responsive layouts for desktop and mobile devices.

### 7.2 Authentication and Registration

The public landing navbar uses a single **Get Started** CTA (`/get-started`) instead of a separate navbar Sign In link. From `/get-started`, users choose between **Log In** (`/get-started/login`, unified animated Individual/Advocate login) or **New User** (`/get-started/register`, role selection leading to `/get-started/register/individual` or `/get-started/register/advocate`). All `(auth)` routes share the light Ivory auth navbar without a footer.

**Features:**
- Get Started entry selection (`/get-started`).
- Unified animated Individual/Advocate login (`/get-started/login`).
- Separate Individual (`/get-started/register/individual`) and Advocate (`/get-started/register/advocate`) registration via role selection (`/get-started/register`).
- Logout, form validation, authentication state management, role-based access control, and password recovery (`/forgot-password`, `/reset-password`).

### 7.3 Individual Dashboard

The individual dashboard should provide access to:

- Dashboard overview.
- Legal assistance requests (dual AI intake: **Custom Case** free-form or **Predefined Case** category-specific guided questionnaire → Supporting Proofs → AI Case Analysis & user-controlled Verify & Refine → Case Draft → Final Approval → Find an Advocate).
- Advocate discovery.
- Messages.
- Documents.
- Profile management.
- Notifications.
- Settings.

### 7.4 Advocate Portal

The Advocate Portal provides verified and onboarding legal professionals with:

- **Advocate Dashboard:** Overview of pending incoming requests, active cases, unread messages, upcoming consultations, and verification status.
- **Professional Verification:** Bar Council enrollment submission, certificate upload, and verification status tracking.
- **Two-Stage Request & Case Workflow:**
  - *Stage 1 — Conversation Acceptance:* Review incoming individual requests, inspect shared Case Documents, and accept or reject initial conversation without creating an active case.
  - *Stage 2 — Formal Case Acceptance:* After communicating with the individual and reviewing supporting documents, separately accept or reject the formal case to create an Active Case Workspace.
- **Case Management & Viewers:** Active cases list, Case Workspace, Case Document Viewer, and Evidence Viewer.
- **Two Separate AI Experiences:**
  - *AI Case Assistant:* Case-scoped AI inside Case Workspace for authorized case documents, evidence inspection, OCR summaries, inconsistencies, missing evidence, and drafting.
  - *AI Legal Workspace:* Independent general Indian legal research, legal explanations, and drafting workspace outside any specific client case.
- **Documents, Profile & Availability:** My Documents, My Public Profile, Availability & Schedule, Messages Inbox & Conversation, Notifications, and Settings.

### 7.4A Admin Portal

The Admin Portal provides authorized platform administrators with governance and compliance workflows across five routes (`src/app/admin/`):

- **Admin Dashboard (`/admin/dashboard`):** Operations overview for pending advocate KYC, verified advocates, AI intake compliance, and 24-hour audit events.
- **Verification Queue (`/admin/verification-queue`):** Inspect Bar Council credentials and approve, request correction, or reject advocate verification applications.
- **Audit Log (`/admin/audit-log`):** Chronological governance trail of document approvals, Stage 1/Stage 2 transitions, and verification actions.
- **AI Monitoring (`/admin/ai-monitoring`):** Monitor disclaimer enforcement, fact attribution rates (`Confirmed` / `Inferred` / `Unverified`), and guardrail alerts.
- **Users & Role Governance (`/admin/users`):** Preserved existing module for searching and filtering `individual`, `advocate`, and `admin` accounts.

Every Admin route folder contains `page.tsx` (Next.js App Router implementation) and `page.md` (route specification).

### 7.5 Legal Assistance Request Management

Individuals should be able to submit legal assistance requests.

**Proposed workflow:**

1. Individual submits a legal assistance request.
2. The platform makes the request available to suitable advocates.
3. Advocate reviews the request.
4. Advocate accepts or rejects the request.
5. Individual can view the request status.
6. Both parties can communicate through the platform after the appropriate access is granted.

### 7.6 Advocate Discovery

The platform should allow individuals to discover advocates.

**Expected features:**
- View advocate profiles.
- Search advocates.
- Filter advocates using available profile information.
- View professional details and practice areas.
- Access relevant advocate information before submitting a request.

### 7.7 AI Legal Assistant

Nyaya Saarathi should provide an AI-powered assistant for general legal information.

**Expected features:**
- Accept user questions in conversational form.
- Provide understandable responses.
- Support general legal information queries.
- Allow guest users to send text messages.
- Allow authenticated users to access additional capabilities, including document sharing where implemented.
- Maintain conversation context where supported.

**Important limitations:**
- The AI assistant must not present itself as a qualified advocate.
- It must not replace professional legal advice.
- It should avoid inventing laws, judgments, legal provisions, or citations.
- Responses involving important legal decisions should encourage users to consult a qualified legal professional.
- Uploaded documents and personal information must be handled securely.

### 7.8 Document Management

The platform should support document-related functionality for authenticated users.

**Proposed features:**
- Upload legal documents.
- View uploaded documents.
- Access documents associated with relevant requests.
- Support document sharing where permissions allow.
- Apply secure file access controls.

### 7.9 Messaging and Notifications

**Messaging:**
- Enable communication between individuals and advocates.
- Display conversation history.
- Restrict access to authorized participants.

**Notifications:**
- Notify individuals about request status changes.
- Notify advocates about new requests.
- Display relevant platform updates.

## 8. Non-Functional Requirements

### 8.1 Security
- Use secure authentication.
- Implement role-based authorization.
- Apply Supabase Row Level Security (RLS).
- Protect personal and legal information.
- Validate user input.
- Restrict unauthorized document access.

### 8.2 Performance
- Maintain reasonable page loading times.
- Optimize frontend assets.
- Avoid unnecessary API requests.
- Support efficient database queries.

### 8.3 Usability
- Provide simple and consistent navigation.
- Use understandable language.
- Maintain a professional legal-service design.
- Ensure forms are easy to complete.
- Provide clear feedback for user actions.

### 8.4 Responsiveness
- Support desktop, tablet, and mobile screen sizes.
- Maintain consistent layouts across devices.

### 8.5 Maintainability
- Use reusable components.
- Follow a modular project structure.
- Maintain consistent naming conventions.
- Keep frontend, backend, and AI service responsibilities organized.

### 8.6 Reliability
- Handle API and network errors.
- Validate important operations.
- Prevent unauthorized access to protected resources.
- Provide meaningful error messages.

## 9. Technology Stack

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React

### Backend
- Next.js API Routes
- Supabase

### Database and Authentication
- Supabase PostgreSQL
- Supabase Auth
- Row Level Security (RLS)

### Storage and Real-Time Features
- Supabase Storage
- Supabase Realtime

### AI Service
- Python
- FastAPI
- Pydantic
- Retrieval-Augmented Generation (RAG)
- Supabase pgvector

### Document Processing
- PyMuPDF
- Tesseract OCR

### Development and Testing
- Git and GitHub
- pnpm
- Playwright
- Vitest
- Pytest

### Deployment
- Vercel – Frontend and Next.js application
- Render or Railway – AI service (to be finalized)

## 10. Scope of the Project

### 10.1 In Scope

- Public website.
- Individual and advocate registration.
- Login and authentication.
- Role-based dashboards.
- Advocate discovery.
- Legal assistance request management.
- AI-powered general legal information assistant.
- Messaging.
- Document management.
- Notifications.
- Secure user and data management.

### 10.2 Out of Scope

The following are not guaranteed features of the initial release:

- Providing legally binding advice.
- Replacing advocates or legal professionals.
- Representing users in courts.
- Automated filing of court cases.
- Guaranteeing legal outcomes.
- Direct integration with every Indian court or government legal system.

## 11. High-Level User Workflows

### 11.1 Individual User Workflow

1. Visit Nyaya Saarathi.
2. Register as an individual.
3. Log in.
4. Access the individual dashboard.
5. Explore legal resources or use the AI assistant.
6. Search for an advocate.
7. Submit a legal assistance request.
8. Track the request.
9. Communicate with the advocate.
10. Manage relevant documents.

### 11.2 Advocate Workflow

1. Visit Nyaya Saarathi.
2. Register as an advocate.
3. Complete professional profile information.
4. Log in.
5. Access the advocate dashboard.
6. Review incoming requests.
7. Accept or reject requests.
8. Communicate with individuals.
9. Manage relevant request information and documents.
10. Update availability and profile information.

### 11.3 Guest User Workflow

1. Visit Nyaya Saarathi.
2. Explore public pages.
3. Read available legal resources.
4. Use the guest chatbot for text-based questions.
5. Register or log in to access authenticated features.

## 12. Design and User Experience Requirements

The platform should follow a professional, simple, and trustworthy design suitable for a legal assistance service.

**Design principles:**
- Professional and judiciary-inspired appearance.
- Simple navigation.
- Consistent typography and spacing.
- Responsive layouts.
- Accessible color contrast.
- Minimal unnecessary animations and visual effects.
- Clear forms and action buttons.

**Proposed design palette:**

| Purpose | Color |
|---|---|
| Primary | #702F42 |
| Secondary | #A64F60 |
| Accent | #B49A68 |
| Main Background | #F8F6F1 |
| Secondary Background | #F1EEE8 |
| Text | #292B30 |
| Secondary Text | #686868 |
| Border | #E5E0D8 |

**Proposed font:** Inter, with suitable fallback fonts.

## 13. Success Criteria

The project can be evaluated using the following criteria:

- Users can register and log in using the correct role.
- Individuals can access their dashboard and relevant features.
- Advocates can access their dashboard and manage incoming requests.
- Individuals can discover advocates and submit requests.
- Request status can be tracked by authorized users.
- The AI assistant can respond to supported general legal information queries.
- User data and documents are protected by access controls.
- Public and authenticated pages work across supported screen sizes.
- Core user workflows pass the planned tests.

## 14. Future Enhancements

Potential future improvements include:

- Multilingual legal assistance.
- Improved AI-based legal document understanding.
- Advanced advocate search and filtering.
- Appointment scheduling.
- Video consultation.
- Advanced analytics dashboards.
- Additional notification channels.
- Integration with verified legal information sources.

## 15. Assumptions and Open Questions

The following details need confirmation during development:

- Advocate verification process.
- Exact advocate search and filtering criteria.
- Legal request categories and status definitions.
- Messaging implementation and real-time requirements.
- Document file formats and upload limits.
- AI model and verified legal knowledge sources.
- Guest chatbot usage limits.
- Notification delivery methods.
- Final deployment configuration.

## 16. Conclusion

Nyaya Saarathi aims to simplify access to general legal information and advocate discovery through a centralized digital platform.

By combining individual and advocate dashboards, legal assistance request management, secure communication, document handling, and an AI-powered legal information assistant, the project seeks to make the initial legal assistance process more accessible and organized.

The platform will prioritize usability, security, reliability, and responsible use of AI.

---

**End of Product Requirements Document**


---

## Private Admin Authentication & Governance Access

- **Invite-Only Admin Entry:** `/admin` serves the private Admin Login screen (`AdminLoginForm`) when unauthenticated. No public Admin Sign Up or registration route exists.
- **Server-Side Role Verification:** `POST /api/admin/login` authenticates via Supabase Auth (`signInWithPassword`) and verifies `user.app_metadata.role === "admin"` on the server; Individual and Advocate accounts are rejected.
- **Protected Admin Routes:** `/admin/dashboard`, `/admin/users`, `/admin/verification-queue`, `/admin/audit-log`, and `/admin/ai-monitoring` are protected by both `src/middleware.ts` and independent server-side checks in `src/app/admin/layout.tsx` (`getVerifiedAdminSession()`).
- **Private Provisioning & Logout:** Admin accounts are provisioned privately via `frontend/scripts/provision-admin.ts` using `SUPABASE_SERVICE_ROLE_KEY` on the server. Logout (`POST /api/admin/logout`) clears the Supabase session and redirects to `/admin`.
