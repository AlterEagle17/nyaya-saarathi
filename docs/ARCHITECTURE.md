# Nyaya Saarathi – System Architecture

**Document Version:** 1.1  
**Status:** Draft  
**Project:** Nyaya Saarathi  
**Last Updated:** December 2026

---

## 1. Introduction

This document describes the system architecture, project structure, technology stack, application layers, module organization, data flow, and development standards of Nyaya Saarathi.

Nyaya Saarathi follows a modular application architecture that separates frontend presentation, backend business logic, authentication, database operations, document processing, and AI services.

The architecture is designed to provide:

- Maintainable code structure.
- Reusable components.
- Clear separation of responsibilities.
- Secure data access.
- Consistent page development.
- Scalable application modules.
- Independent development and testing.

## 2. Architecture Overview

The system consists of the following major layers:

1. Presentation Layer
2. Application Layer
3. Authentication and Authorization Layer
4. Database and Storage Layer
5. AI Processing Layer
6. External Services and Deployment Layer

### 2.1 High-Level Architecture

```text
                    USERS
                      |
          +-----------+-----------+
          |           |           |
        Guest      Individual   Advocate
          |           |           |
          +-----------+-----------+
                      |
                FRONTEND LAYER
                Next.js + React
                  TypeScript
                Tailwind CSS
                      |
               APPLICATION LAYER
                Next.js API Routes
                      |
          +-----------+-----------+
          |           |           |
       Auth       Business      AI API
       Logic       Logic           |
          |           |        FastAPI
          |           |           |
          +-----------+-----------+
                      |
                 DATA LAYER
                   Supabase
          +-----------+-----------+
          |           |           |
       PostgreSQL   Storage      Auth
          |           |           |
         RLS       Documents   Sessions
          |
       pgvector
          |
      AI Retrieval
```

## 3. Technology Stack

### 3.1 Frontend

| Technology | Responsibility |
|---|---|
| Next.js App Router | Application framework and routing |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | Reusable UI components |
| Lucide React | Icons |

### 3.2 Backend

| Technology | Responsibility |
|---|---|
| Next.js API Routes | Application API endpoints |
| Supabase | Backend services and database |
| Python | AI service development |
| FastAPI | AI service API |
| Pydantic | Request and response validation |

### 3.3 Database and Storage

| Technology | Responsibility |
|---|---|
| Supabase PostgreSQL | Structured application data |
| Supabase Auth | Authentication |
| Supabase Storage | File storage |
| Supabase Realtime | Real-time updates |
| pgvector | Vector storage and similarity search |

### 3.4 AI and Document Processing

| Technology | Responsibility |
|---|---|
| RAG | Retrieval-Augmented Generation |
| PyMuPDF | PDF text extraction |
| Tesseract OCR | Scanned document text extraction |
| pgvector | Similarity-based information retrieval |

### 3.5 Development and Deployment

| Technology | Responsibility |
|---|---|
| Git | Version control |
| GitHub | Repository and collaboration |
| pnpm | Package management |
| Vercel | Next.js deployment |
| Render / Railway | AI service deployment |
| Playwright | End-to-end testing |
| Vitest | Frontend and unit testing |
| Pytest | Python testing |

---

## 4. Overall Project Structure

The project is organized into separate directories for frontend, AI services, database configuration, testing, and documentation.

```text
nyaya-saarathi/
│
├── frontend/
│
├── ai-service/
│
├── supabase/
│
├── tests/
│
├── docs/
│
├── README.md
│
└── .gitignore
```

### Directory Responsibilities

| Directory | Responsibility |
|---|---|
| frontend | Next.js application |
| ai-service | Python AI service |
| supabase | Database and Supabase configuration |
| tests | Application testing |
| docs | Project and development documentation |
| README.md | Project introduction and setup |

---

## 5. Frontend Architecture

The frontend is developed using Next.js App Router and TypeScript.

The application uses route-based organization, reusable UI components, and feature-based code organization.

### 5.1 Frontend Folder Structure

```text
frontend/
│
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── src/
│   │
│   ├── app/
│   │   │
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── page.md
│   │   │   ├── about/
│   │   │   │   ├── page.tsx
│   │   │   │   └── page.md
│   │   │   ├── services/
│   │   │   │   ├── page.tsx
│   │   │   │   └── page.md
│   │   │   ├── how-it-works/
│   │   │   │   ├── page.tsx
│   │   │   │   └── page.md
│   │   │   ├── resources/
│   │   │   │   ├── page.tsx
│   │   │   │   └── page.md
│   │   │   └── contact/
│   │   │       ├── page.tsx
│   │   │       └── page.md
│   │   │
│   │   ├── (auth)/
│   │   │   ├── layout.tsx
│   │   │   ├── forgot-password/
│   │   │   │   ├── page.tsx
│   │   │   │   └── page.md
│   │   │   ├── reset-password/
│   │   │   │   ├── page.tsx
│   │   │   │   └── page.md
│   │   │   └── get-started/
│   │   │       ├── page.tsx
│   │   │       ├── page.md
│   │   │       ├── login/
│   │   │       │   ├── page.tsx
│   │   │       │   └── page.md
│   │   │       └── register/
│   │   │           ├── page.tsx
│   │   │           ├── page.md
│   │   │           ├── individual/
│   │   │           │   ├── page.tsx
│   │   │           │   └── page.md
│   │   │           └── advocate/
│   │   │               ├── page.tsx
│   │   │               └── page.md
│   │   │
│   │   ├── individual/
│   │   │   ├── ai/
│   │   │   │   ├── assistant/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── consultation/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── proof-upload/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── proof-analysis/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── document-draft/
│   │   │   │   │   ├── page.md
│   │   │   │   │   └── page.tsx
│   │   │   │   └── final-approval/
│   │   │   │       ├── page.md
│   │   │   │       └── page.tsx
│   │   │   ├── dashboard/
│   │   │   │   ├── page.md
│   │   │   │   └── page.tsx
│   │   │   ├── documents/
│   │   │   │   ├── page.md
│   │   │   │   └── page.tsx
│   │   │   ├── find-advocate/
│   │   │   │   ├── page.md
│   │   │   │   └── page.tsx
│   │   │   ├── messages/
│   │   │   │   ├── page.md
│   │   │   │   └── page.tsx
│   │   │   ├── notifications/
│   │   │   │   ├── page.md
│   │   │   │   └── page.tsx
│   │   │   ├── profile/
│   │   │   │   ├── page.md
│   │   │   │   └── page.tsx
│   │   │   ├── requests/
│   │   │   │   ├── page.md
│   │   │   │   └── page.tsx
│   │   │   ├── settings/
│   │   │   │   ├── page.md
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   │
│   │   ├── advocate/
│   │   │   ├── ai/
│   │   │   │   └── workspace/
│   │   │   ├── availability/
│   │   │   ├── cases/
│   │   │   │   └── [caseId]/
│   │   │   │       ├── documents/
│   │   │   │       │   └── [documentId]/
│   │   │   │       └── evidence/
│   │   │   │           └── [evidenceId]/
│   │   │   ├── dashboard/
│   │   │   ├── documents/
│   │   │   ├── messages/
│   │   │   │   └── [conversationId]/
│   │   │   ├── notifications/
│   │   │   ├── profile/
│   │   │   ├── requests/
│   │   │   │   └── [requestId]/
│   │   │   ├── settings/
│   │   │   ├── verification/
│   │   │   └── layout.tsx
│   │   │
│   │   └── ...

### 5.2 Advocate Portal Architecture & Workflow Boundaries

- **Shared Layout & Navigation:** `src/app/advocate/layout.tsx` wraps all Advocate routes in `AdvocateLayout` → `PortalShell` + `AdvocateSidebar` (`PortalNavList` `ink` variant) with `WORKSPACE`, `PROFESSIONAL`, and `ACCOUNT` sections.
- **Feature Organization:** `src/features/advocate/` is organized by domain (`dashboard`, `verification`, `requests`, `messages`, `cases`, `documents`, `evidence`, `ai-case-assistant`, `ai-legal-workspace`, `profile`, `availability`, `notifications`, `settings`).
- **Stage 1 vs. Stage 2 Separation:** Accepting a conversation in `/advocate/requests/[requestId]` enables Stage 1 messaging without creating an active case; Stage 2 formal acceptance creates an Active Case Workspace under `/advocate/cases/[caseId]`.
- **Two AI Experiences:** `ai-case-assistant` (case-scoped inside Case Workspace using authorized case documents and evidence) is strictly separated from `ai-legal-workspace` (`/advocate/ai/workspace`, independent general Indian legal research and drafting).
- **Future Backend Boundaries:** `backend/database_service` will own verification records, two-stage request/case state transitions, and RLS-enforced document permissions; `backend/ai_service` will handle OCR, evidence analysis, and RAG queries.
│   │   │
│   │   ├── api/
│   │   │
│   │   ├── layout.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── ui/
│   │   ├── navbar/
│   │   ├── footer/
│   │   └── chatbot/
│   │
│   ├── features/
│   │   ├── auth/
│   │   ├── landing/
│   │   ├── individual/
│   │   ├── advocate/
│   │   ├── requests/
│   │   ├── messaging/
│   │   └── documents/
│   │
│   ├── lib/
│   │   └── supabase/
│   │       ├── client.ts
│   │       └── server.ts
│   │
│   └── types/
│
├── package.json
└── tsconfig.json
```

**Note:** This is the proposed logical structure. The actual repository must be inspected before applying or reorganizing directories. The example shows the required page documentation pattern, not an exhaustive list of routes.

---

## 6. Page-Level Documentation Architecture

### 6.1 Core Principle

Every individual page must have two main files inside its corresponding page folder:

1. `page.tsx` – Actual page implementation.
2. `page.md` – Page-specific UI/UX specification and development instructions.

Both files have separate responsibilities but must remain consistent.

### 6.2 File Responsibilities

#### page.md – Page Specification

The Markdown file acts as the blueprint for the page.

It documents:

- Page purpose and target users.
- Overall layout.
- Block-by-block structure.
- Section order and alignment.
- Content allocation.
- Heading and description text.
- Component placement.
- Padding and margin.
- Width, height, and spacing.
- Typography and font weights.
- Color specifications.
- Responsive behaviour.
- Button and form interactions.
- Validation and error messages.
- Component dependencies.
- Implementation notes.

#### page.tsx – Page Implementation

The TSX file contains the actual frontend implementation.

It is responsible for:

- Building the page layout.
- Implementing documented sections.
- Using reusable components.
- Handling interactions.
- Implementing forms and validation.
- Managing page-specific state.
- Integrating APIs when required.
- Supporting responsive layouts.
- Maintaining TypeScript correctness.

### 6.3 Page Development Relationship

```text
       PAGE REQUIREMENT
              |
              v
          page.md
              |
       UI/UX Specification
              |
       +------+------+
       |             |
   Block Design   Content Design
       |             |
       +------+------+
              |
              v
          page.tsx
              |
       React Implementation
              |
              v
       PAGE DEVELOPMENT
              |
              v
       REVIEW AND TESTING
```

### 6.4 Mandatory Page Specification Structure

Every `page.md` should follow a consistent structure.

```markdown
# Page Name

## 1. Page Overview
- Page purpose
- Target user
- Route
- Page type

## 2. Layout Structure
- Overall layout
- Main container
- Alignment

## 3. Block Allocation
- Block 1
- Block 2
- Block 3

## 4. Section Specifications

### Section 1
- Purpose
- Content
- Components
- Width and height
- Padding
- Margin
- Alignment

### Section 2
- Purpose
- Content
- Components
- Spacing

## 5. Content Allocation
- Headings
- Descriptions
- Labels
- Button text
- Informational messages
- Error and success messages

## 6. Typography
- Font family
- Font size
- Font weight
- Line height

## 7. Colors
- Background
- Text
- Buttons
- Borders
- Accent colors

## 8. Responsive Design
- Desktop
- Tablet
- Mobile

## 9. Interactions
- Buttons
- Forms
- Navigation
- Validation
- Loading states

## 10. Component Mapping
- Shared components
- Page-specific components

## 11. Development Notes
- Implementation instructions
- Dependencies
- API requirements
- Special considerations
```

### 6.5 Page Implementation Rules

1. Every page must have its own `page.md`.
2. Every page must have its corresponding `page.tsx`.
3. The Markdown specification must be prepared before implementing the page.
4. The TSX implementation must follow the approved page specification.
5. Content and section order must remain consistent with the MD file.
6. Shared components should be reused instead of duplicated.
7. Responsive behaviour must be documented and implemented.
8. Changes to the page design must be reflected in the corresponding MD file.
9. Developers must not introduce major layout changes without updating the specification.
10. Page-level specifications must be reviewed before implementation is considered complete.

### 6.6 Example Page Folder

```text
login/
├── page.md
└── page.tsx
```

**page.md:** Explains the login page blocks, form content, measurements, spacing, and interactions.

**page.tsx:** Implements the login page according to the documented specification.

---

## 7. Reusable Component Architecture

Common UI elements should be maintained separately to avoid duplication.

### Shared Components

Examples:

- Navbar
- Footer
- Logo
- Buttons
- Input fields
- Form controls
- Modal
- Dialog
- Cards
- Chatbot components
- Loading indicators

### Component Responsibilities

- Maintain consistent visual appearance.
- Support reuse across multiple pages.
- Accept configurable props.
- Follow common design standards.
- Keep page-specific business logic outside generic UI components where practical.

Page-specific components should be organized within the relevant feature directory when appropriate.

---

## 8. Backend Architecture

Next.js API Routes handle application-level backend operations.

### Responsibilities

- Receive frontend API requests.
- Validate request data.
- Verify authentication.
- Enforce authorization.
- Apply business rules.
- Perform database operations.
- Communicate with the AI service.
- Return structured responses.

### Backend Request Flow

```text
Frontend
   |
   v
Next.js API Route
   |
   v
Authentication Check
   |
   v
Input Validation
   |
   v
Authorization
   |
   v
Business Logic
   |
   v
Database / External Service
   |
   v
API Response
   |
   v
Frontend
```

---

## 9. Authentication and Authorization Architecture

Supabase Auth is responsible for user authentication.

The platform supports these user roles:

- Guest
- Individual
- Advocate
- Admin

### Admin Portal App Router Structure

```text
frontend/src/app/admin/
├── layout.tsx
├── dashboard/          (page.tsx, page.md)
├── verification-queue/ (page.tsx, page.md)
├── audit-log/          (page.tsx, page.md)
├── ai-monitoring/      (page.tsx, page.md)
└── users/              (page.tsx, page.md)
```

Each Admin route folder pairs `page.tsx` (implementation) with `page.md` (specification) under `AdminLayout` and `AdminSidebar`.

### Responsibilities

- User registration.
- Login and logout.
- Session management.
- Role identification.
- Protected route access.
- Server-side authorization.
- Database access restrictions.

### Security Rules

- Never trust frontend role information alone.
- Verify users on the server.
- Apply Supabase Row Level Security.
- Keep privileged service-role credentials on the server.
- Protect authenticated API endpoints.
- Restrict document access according to permissions.

---

## 10. Database Architecture

Supabase PostgreSQL is used to store structured application data.

### Proposed Database Entities

| Entity | Purpose |
|---|---|
| profiles | Common user profile information |
| advocate_profiles | Advocate-specific details |
| legal_requests | Legal assistance requests |
| conversations | Conversation information |
| messages | Communication records |
| documents | Document metadata |
| notifications | User notifications |
| verification_records | Advocate verification information |

### Database Principles

- Unique identifiers.
- Foreign-key relationships.
- Appropriate indexes.
- Data validation.
- Role-based access.
- Row Level Security.
- Consistent relationships between records.

Exact table names, columns, constraints, and policies must be finalized during database design.

---

## 11. AI Service Architecture

The AI service is developed separately using Python and FastAPI.

### Responsibilities

- Receive chatbot queries.
- Validate requests.
- Retrieve relevant legal information.
- Process retrieved context.
- Generate responses.
- Return structured responses.

### RAG Processing Flow

```text
User Question
     |
     v
FastAPI Endpoint
     |
     v
Query Processing
     |
     v
Embedding Generation
     |
     v
Supabase pgvector
     |
     v
Relevant Information
     |
     v
Context Preparation
     |
     v
AI Model
     |
     v
Response Validation
     |
     v
Chatbot Response
```

The AI model provider, embedding model, and verified legal knowledge sources must be finalized before production implementation.

The AI assistant must provide general legal information and must not present itself as a qualified advocate.

---

## 12. Document Processing Architecture

Document processing supports document-related features and planned AI capabilities.

### Proposed Processing Flow

```text
User Upload
    |
    v
Authentication Check
    |
    v
File Validation
    |
    v
Supabase Storage
    |
    v
Document Processing
    |
    v
Text Extraction
    |
 +--+----------+
 |             |
PyMuPDF     Tesseract OCR
 |             |
 +------+------+
        |
        v
Text Processing
        |
        v
Chunk Generation
        |
        v
Embedding Generation
        |
        v
Supabase pgvector
```

Document access must be restricted to authorized users.

---

## 13. Messaging and Real-Time Architecture

Supabase Realtime may be used for messaging and relevant application updates.

### Proposed Workflow

1. User sends a message.
2. Backend validates the user.
3. Conversation permissions are checked.
4. Message is stored in PostgreSQL.
5. Authorized participants receive updates.
6. Frontend updates the conversation interface.

Realtime subscriptions must follow the platform's authorization rules.

---

## 14. Storage Architecture

Supabase Storage is responsible for storing uploaded files.

### Responsibilities

- Secure file storage.
- File metadata management.
- File access control.
- Document association with users or requests.
- Authorized file retrieval.

Private storage should be used for personal and legal documents unless a specific file is intentionally public.

---

## 15. Security Architecture

Security is essential because Nyaya Saarathi may handle personal information and legal documents.

### Security Measures

- Supabase authentication.
- Server-side authorization.
- Row Level Security.
- API request validation.
- Secure file access.
- Environment variable management.
- HTTPS for deployed services.
- Protected credentials.
- Safe error handling.
- Access restrictions for user data.

---

## 16. Deployment Architecture

### Proposed Deployment

| Component | Platform |
|---|---|
| Next.js application | Vercel |
| AI service | Render or Railway |
| PostgreSQL | Supabase |
| Authentication | Supabase Auth |
| File storage | Supabase Storage |
| Source code | GitHub |

### Deployment Flow

```text
Developer
    |
    v
GitHub Repository
    |
    +------------------+
    |                  |
    v                  v
Next.js Application   AI Service
    |                  |
    v                  v
Vercel             Render / Railway
    |                  |
    +--------+---------+
             |
          Supabase
             |
       Database, Auth,
       Storage, Realtime
```

Deployment platforms are proposed and subject to final configuration.

---

## 17. Testing Architecture

### Frontend Testing
- Component testing.
- Form validation.
- UI interaction.
- Responsive behaviour.
- End-to-end user workflows.

Tools: Vitest and Playwright.

### Backend Testing
- API endpoint testing.
- Request validation.
- Authorization testing.
- Database operation testing.

### AI Service Testing
- API validation.
- Retrieval testing.
- Response handling.
- Error handling.

Tool: Pytest.

---

## 18. Development Architecture and Workflow

All pages and modules should follow a consistent development process.

### Page Development Workflow

1. Understand the page requirement.
2. Identify the target user and page purpose.
3. Prepare the page-level `page.md`.
4. Define page blocks and section order.
5. Allocate content to each block.
6. Specify padding, margin, alignment, and dimensions.
7. Define responsive behaviour.
8. Review and approve the page specification.
9. Implement the page in `page.tsx`.
10. Test the page against its specification.
11. Update `page.md` if approved design changes occur.

### Feature Development Workflow

1. Understand the feature requirement.
2. Identify affected modules.
3. Define the required components and APIs.
4. Implement the feature.
5. Test the feature.
6. Review code and integration.
7. Merge approved changes into the shared branch.

Detailed team conventions and Git workflows are maintained in `FeatureDevelopment.md`.

---

## 19. Architecture Principles

The project follows these principles:

1. Modular architecture.
2. Separation of concerns.
3. Page-level documentation.
4. Reusable components.
5. Consistent UI/UX specifications.
6. Secure authentication and authorization.
7. Server-side validation.
8. Maintainable API design.
9. Testable application modules.
10. Responsible AI integration.
11. Consistent database access policies.
12. Clear development documentation.

---

## 20. Future Architecture Improvements

Potential improvements include:

- Background processing for document extraction.
- Improved caching.
- Advanced monitoring and logging.
- Automated deployment pipelines.
- Scalable AI infrastructure.
- Database performance optimization.
- Advanced multilingual AI support.

These improvements can be introduced as the platform evolves.

---

## 21. Conclusion

Nyaya Saarathi follows a modular architecture built around Next.js, Supabase, and a separate FastAPI-based AI service.

The frontend uses a page-level documentation approach in which every page has a `page.md` specification and a corresponding `page.tsx` implementation.

This ensures that page layouts, blocks, content allocation, spacing, interactions, and responsive behaviour are documented before implementation.

The architecture establishes a common foundation for consistent development, team collaboration, testing, security, and future expansion.

---

**End of System Architecture Document**


---

## Admin Authentication & Authorization Architecture

1. **Provisioning:** Admin accounts are provisioned server-side via `frontend/scripts/provision-admin.ts` using `SUPABASE_SERVICE_ROLE_KEY`, setting `app_metadata.role = "admin"`.
2. **Authentication Flow (`/admin`):**
   - `AdminLoginForm` submits credentials to `POST /api/admin/login`.
   - The server route signs in via `@/lib/supabase/server` (`signInWithPassword`) and inspects `user.app_metadata?.role`.
   - Non-admin users are immediately signed out and rejected (`403`).
3. **Defense-in-Depth Route Protection:**
   - **Middleware (`src/middleware.ts`):** Refreshes `@supabase/ssr` cookies, forwards `x-pathname`, and redirects unauthenticated or non-admin requests to `/admin/*` sub-routes.
   - **Server Layout (`src/app/admin/layout.tsx`):** Independently calls `getVerifiedAdminSession()` (`@/lib/auth/admin-auth`) via `supabase.auth.getUser()` before rendering `<AdminLayout>` for any protected Admin screen.
4. **Logout:** `AdminLayout` invokes `POST /api/admin/logout` (`supabase.auth.signOut()`) and redirects to `/admin`.
