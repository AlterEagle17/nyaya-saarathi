# Nyaya Saarathi – Feature Development Guidelines

**Document Version:** 1.0  
**Status:** Draft  
**Project:** Nyaya Saarathi  
**Last Updated:** December 2026

---

## 1. Introduction

This document defines the standard development workflow and guidelines for building Nyaya Saarathi.

It establishes a consistent process for:

- Feature planning.
- Page-level documentation.
- UI/UX implementation.
- Frontend development.
- Backend integration.
- AI service development.
- Database operations.
- Testing and debugging.
- Git collaboration.
- Code review and integration.

All team members should follow these guidelines to maintain consistency and reduce development conflicts.

## 2. Development Principles

The project follows these principles:

1. Understand requirements before coding.
2. Prepare documentation before implementation.
3. Follow the approved architecture.
4. Maintain reusable components.
5. Avoid unnecessary code duplication.
6. Follow consistent naming conventions.
7. Validate user input.
8. Implement secure access controls.
9. Test features before integration.
10. Update documentation when requirements or implementation change.

## 3. Feature Development Lifecycle

Every feature should follow this development lifecycle:

```text
Requirement Identification
          |
          v
Requirement Analysis
          |
          v
Module Identification
          |
          v
UI/UX Planning
          |
          v
Documentation
          |
          v
Implementation
          |
          v
Testing
          |
          v
Code Review
          |
          v
Integration
          |
          v
Feature Completion
```

### 3.1 Requirement Identification

Before starting development:

- Understand the purpose of the feature.
- Identify its target users.
- Identify the problem it solves.
- List expected functionalities.
- Identify dependencies on other modules.

### 3.2 Requirement Analysis

The team should identify:

- Required pages.
- Required components.
- Required APIs.
- Database dependencies.
- Authentication requirements.
- Authorization rules.
- Validation requirements.
- Error and loading states.

### 3.3 Module Identification

Identify which project module owns the feature.

Examples:

| Feature | Responsible Module |
|---|---|
| Login | Authentication |
| Registration | Authentication |
| Individual dashboard | Individual |
| Advocate dashboard | Advocate |
| Legal request | Legal Assistance Request |
| Advocate search | Advocate Discovery |
| Chatbot | AI Legal Assistant |
| File upload | Document Management |
| Chat messages | Messaging |

---

## 4. Page-Level Development Workflow

Every frontend page must follow a documentation-first implementation process.

Each page folder must contain:

```text
page-folder/
├── page.md
└── page.tsx
```

### 4.1 page.md – UI/UX Specification

The `page.md` file defines how the page should be designed and implemented.

It must contain the following information:

1. Page overview.
2. Page purpose.
3. Target users.
4. Route information.
5. Overall layout.
6. Block-by-block allocation.
7. Section specifications.
8. Content allocation.
9. Component placement.
10. Padding and margin.
11. Width and height.
12. Typography.
13. Colors.
14. Responsive behaviour.
15. User interactions.
16. Form validation.
17. Loading, error, and success states.
18. Development notes.

### 4.2 Block and Section Documentation

Every page should be divided into logical blocks.

Example: Login page.

| Block | Content |
|---|---|
| Block 1 | Navigation bar |
| Block 2 | Login heading and description |
| Block 3 | Email and password fields |
| Block 4 | Forgot password and login button |
| Block 5 | Registration link |
| Block 6 | Footer |

Each block must document:

- Purpose.
- Content.
- Alignment.
- Width and height.
- Padding.
- Margin.
- Gap.
- Typography.
- Colors.
- Responsive behaviour.

### 4.3 Content Allocation

The Markdown specification must clearly define the content displayed in each section.

Examples:

- Main heading.
- Supporting description.
- Input labels.
- Placeholder text.
- Button labels.
- Informational messages.
- Validation messages.
- Empty-state messages.
- Error and success messages.

Avoid leaving important user-facing content undefined.

### 4.4 page.tsx – Implementation

The `page.tsx` file must implement the approved page specification.

Development rules:

- Follow the documented block order.
- Use reusable components.
- Maintain consistent spacing.
- Follow the approved design system.
- Implement all documented interactions.
- Support desktop, tablet, and mobile.
- Use TypeScript types appropriately.
- Avoid unnecessary duplication.
- Maintain accessibility.

### 4.5 Page Completion Criteria

A page is considered complete when:

- Its `page.md` is prepared.
- Its `page.tsx` is implemented.
- All documented blocks are present.
- Content matches the specification.
- Spacing and alignment are verified.
- Responsive behaviour is tested.
- Interactions work correctly.
- Loading, error, and success states are handled where applicable.
- Code review is completed.

---

## 5. Frontend Development Guidelines

### 5.1 Component Development

Use reusable components for common interface elements.

Examples:

- Navbar.
- Footer.
- Buttons.
- Input fields.
- Form controls.
- Cards.
- Modals.
- Dialogs.
- Loading indicators.
- Chatbot components.

### 5.2 Naming Conventions

| Item | Convention | Example |
|---|---|---|
| React components | PascalCase | LoginForm.tsx |
| Functions | camelCase | handleLogin() |
| Variables | camelCase | userDetails |
| Constants | UPPER_SNAKE_CASE | API_BASE_URL |
| Folders | lowercase / kebab-case | login-form |
| TypeScript types | PascalCase | UserProfile |

### 5.3 Styling Guidelines

- Use Tailwind CSS consistently.
- Follow the approved color palette.
- Maintain consistent spacing.
- Avoid unnecessary inline styling.
- Avoid excessive animations.
- Ensure readable typography.
- Maintain responsive layouts.

### 5.4 Frontend Validation

Forms should include:

- Required-field validation.
- Email format validation where applicable.
- Password validation where applicable.
- Clear error messages.
- Loading states.
- Success feedback.
- Prevention of duplicate submissions where necessary.

---

## 6. Backend Development Guidelines

Backend operations should be implemented using Next.js API Routes and the defined Supabase services.

### Responsibilities

- Handle API requests.
- Validate incoming data.
- Verify authenticated users.
- Check user permissions.
- Apply business rules.
- Perform database operations.
- Return consistent API responses.
- Handle failures safely.

### API Development Rules

1. Use clear endpoint naming.
2. Validate request data.
3. Apply server-side authorization.
4. Avoid exposing sensitive information.
5. Return appropriate HTTP status codes.
6. Handle database errors.
7. Keep business logic organized.
8. Document important API behaviour.

---

## 7. Database Development Guidelines

The database uses Supabase PostgreSQL.

### Rules

- Define table structures before implementation.
- Use appropriate primary keys.
- Define foreign-key relationships.
- Apply suitable constraints.
- Create indexes where necessary.
- Implement Row Level Security.
- Avoid storing unnecessary personal information.
- Maintain consistent naming conventions.

Database schema changes should be reviewed before being applied to shared environments.

---

## 8. AI Service Development Guidelines

The AI service uses Python and FastAPI.

### Responsibilities

- Receive AI requests.
- Validate request data using Pydantic.
- Process user queries.
- Retrieve relevant information where supported.
- Generate responses.
- Handle unsupported requests.
- Return structured responses.

### AI Development Rules

- Do not fabricate legal provisions or judgments.
- Use reliable legal information sources.
- Validate retrieved context.
- Avoid presenting generated information as guaranteed legal advice.
- Handle missing or insufficient information appropriately.
- Protect user-provided documents and conversations.

### AI Testing

Test:

- Valid queries.
- Invalid requests.
- Empty queries.
- Retrieval failures.
- Unsupported questions.
- API errors.
- Response consistency.

---

## 9. Git and GitHub Collaboration Workflow

GitHub is used for source-code collaboration and version control.

### 9.1 Branch Structure

Proposed branch structure:

```text
main
 |
 +-- development
       |
       +-- feature/auth-login
       |
       +-- feature/auth-register
       |
       +-- feature/individual-dashboard
       |
       +-- feature/advocate-dashboard
       |
       +-- feature/ai-chatbot
```

### Branch Responsibilities

| Branch | Responsibility |
|---|---|
| main | Stable project version |
| development | Shared integration branch |
| feature/* | Individual feature development |
| bugfix/* | Bug fixes |

The team should agree on the final branch protection and merging strategy.

### 9.2 Development Workflow

1. Pull the latest shared development branch.
2. Create or switch to the assigned feature branch.
3. Implement the assigned feature.
4. Test the changes locally.
5. Commit the changes.
6. Push the feature branch.
7. Create a Pull Request.
8. Review the code.
9. Resolve requested changes.
10. Merge after approval.

### 9.3 Commit Message Convention

Use clear commit messages.

Examples:

```text
feat: add individual login page
feat: implement advocate registration
fix: resolve login form validation
style: improve dashboard responsiveness
docs: update login page specification
refactor: organize shared components
test: add authentication tests
```

### 9.4 Git Safety Rules

- Do not commit directly to `main` without approval.
- Do not push untested changes.
- Do not commit `.env` files or secrets.
- Pull the latest shared changes before integrating.
- Resolve merge conflicts carefully.
- Do not overwrite another developer's work.
- Review changed files before committing.

---

## 10. Team Collaboration and Responsibilities

Each team member should work according to the assigned module and feature responsibilities.

### General Responsibilities

- Understand assigned tasks.
- Read relevant project documentation.
- Prepare or update page specifications.
- Communicate dependencies.
- Follow Git workflow.
- Test assigned work.
- Update documentation.
- Review integration issues.

### Task Handover

When a feature is completed, the developer should provide:

- Feature name.
- Files created or modified.
- Implementation summary.
- Dependencies.
- Testing results.
- Known issues.
- Integration instructions.

Exact team-member allocation should be maintained separately in the project task tracker.

---

## 11. Testing and Quality Assurance

Testing must be performed before merging changes.

### 11.1 Frontend Testing

Check:

- Page rendering.
- Navigation.
- Form validation.
- Button interactions.
- Responsive layouts.
- Loading states.
- Error handling.

### 11.2 Backend Testing

Check:

- API responses.
- Input validation.
- Authentication.
- Authorization.
- Database operations.
- Error handling.

### 11.3 AI Testing

Check:

- Query handling.
- Information retrieval.
- Response validation.
- Unsupported query handling.
- Error conditions.

### 11.4 Testing Tools

| Tool | Purpose |
|---|---|
| Vitest | Unit and component testing |
| Playwright | End-to-end testing |
| Pytest | Python testing |

---

## 12. Code Review Guidelines

Before merging, reviewers should verify:

- Code readability.
- Correct implementation.
- TypeScript correctness.
- Component reusability.
- Security.
- Responsive behaviour.
- Error handling.
- Test coverage.
- Documentation consistency.

A feature should not be considered complete solely because it works on the developer's machine.

---

## 13. Documentation Maintenance

Documentation must be updated whenever the implementation or approved requirements change.

### Project-Level Documents

| File | Responsibility |
|---|---|
| PRD.md | Product requirements |
| modules.md | Module responsibilities |
| ARCHITECTURE.md | System architecture |
| FeatureDevelopment.md | Development workflow |

### Page-Level Documents

Every page folder should contain:

| File | Responsibility |
|---|---|
| page.md | Page UI/UX specification |
| page.tsx | Page implementation |

### Documentation Rules

- Prepare page specifications before page implementation.
- Keep specifications consistent with the implemented UI.
- Update architecture when system design changes.
- Update module documentation when responsibilities change.
- Record important implementation decisions.
- Avoid leaving outdated instructions.

---

## 14. Definition of Done

A feature can be marked complete when:

- Requirements are understood.
- Relevant documentation is prepared.
- Implementation is completed.
- Code follows project conventions.
- Input validation is implemented.
- Authorization is verified where applicable.
- Tests are passed.
- Responsive behaviour is checked for UI features.
- Code review is completed.
- Changes are merged successfully.
- Relevant documentation is updated.

---

## 14A. Advocate Portal Implementation Plan

The Advocate Portal follows the same documentation-first, shared-layout architecture as the Individual Portal, with every route pairing `page.tsx` and `page.md`.

| Step | Feature / Screen(s) | Route(s) | Responsibilities & Dependencies | Status |
|---|---|---|---|---|
| 1 | Shared Advocate Layout & Dashboard (01) | `/advocate/dashboard` | `AdvocateLayout`, `AdvocateSidebar`, `PortalShell`, summary metrics, quick actions. | Implemented Demo UI |
| 2 | Professional Verification (02) & Incoming Requests (03) | `/advocate/verification`, `/advocate/requests` | Bar Council verification submission; Stage 1 incoming request listing and filtering. | Implemented Demo UI |
| 3 | Incoming Request Details (04) | `/advocate/requests/[requestId]` | Stage 1 conversation accept/reject and Stage 2 formal case acceptance; depends on Requests & Documents. | Implemented Demo UI |
| 4 | Messages Inbox (05) & Message Conversation (06) | `/advocate/messages`, `/advocate/messages/[conversationId]` | Authorized Stage 1/2 client threads; depends on Requests. | Implemented Demo UI |
| 5 | My Cases (07) & Case Workspace (08) | `/advocate/cases`, `/advocate/cases/[caseId]` | Active case listing and central workspace created after Stage 2 acceptance. | Implemented Demo UI |
| 6 | Case Document Viewer (09) & Evidence Viewer (10) | `/advocate/cases/[caseId]/documents/[documentId]`, `/advocate/cases/[caseId]/evidence/[evidenceId]` | Read-only inspection of approved Case Documents and original evidence; depends on Case Workspace. | Implemented Demo UI |
| 7 | AI Case Assistant (11) | Integrated in `/advocate/cases/[caseId]` | Case-scoped AI using authorized case documents and evidence for summaries, inconsistencies, and drafting. | Implemented Demo UI |
| 8 | Case Document Viewer & Workspace Documents | `/advocate/cases/[caseId]` | Case-scoped document management and viewer inside each Stage 2 Case Workspace. | Implemented Demo UI |
| 9 | My Public Profile (13) & Availability (14) | `/advocate/profile`, `/advocate/availability` | Public advocate directory listing and consultation slot management. | Implemented Demo UI |
| 10 | Notifications (15) & Settings (16) | `/advocate/notifications`, `/advocate/settings` | Notification center synced with header badge, security, and preferences. | Implemented Demo UI |
| 11 | AI Legal Workspace (17) | `/advocate/ai/workspace` | Independent general Indian legal research and drafting assistant (separate from client cases). | Implemented Demo UI |

---

## 14B. Admin Portal Structure

The Admin Portal uses `src/app/admin/layout.tsx` (`AdminLayout` + `AdminSidebar`) and pairs `page.tsx` + `page.md` in every route folder:

| Route | Implementation | Scope & Status |
|---|---|---|
| `/admin/dashboard` | `src/app/admin/dashboard/page.tsx` | Operations KPIs & quick actions (`Implemented Demo UI` + `page.md`). |
| `/admin/verification-queue` | `src/app/admin/verification-queue/page.tsx` | Bar Council credential review queue (`Implemented Demo UI` + `page.md`). |
| `/admin/audit-log` | `src/app/admin/audit-log/page.tsx` | Chronological audit event history (`Implemented Demo UI` + `page.md`). |
| `/admin/ai-monitoring` | `src/app/admin/ai-monitoring/page.tsx` | AI disclaimer & guardrail monitoring (`Implemented Demo UI` + `page.md`). |
| `/admin/users` | *(Preserved existing module)* | Platform user & role governance table (`Implemented Demo UI` + `page.md`). |

---

## 14C. Authentication Entry Flow (`(auth)/get-started/`)

The public landing navbar links to a single **Get Started** entry point (`/get-started`). All `(auth)` routes use `src/app/(auth)/layout.tsx` (light Ivory navbar, no footer) and pair `page.tsx` + `page.md`:

- `/get-started` — Stacked **Log In** vs. **New User** selection page.
- `/get-started/login` — Unified Animated Login (Individual & Advocate 60/40 split).
- `/get-started/register` — Registration Role Selection leading to `/get-started/register/individual` and `/get-started/register/advocate`.

---

## 15. Conclusion

Nyaya Saarathi follows a documentation-first and modular development workflow.

Every page must have a clear UI/UX specification in `page.md` before implementation in `page.tsx`.

Features must be developed, tested, reviewed, and integrated using the defined project standards.

These guidelines help the team maintain consistent implementation, reduce development conflicts, improve code quality, and support future project expansion.

---

**End of Feature Development Guidelines**


---

## Feature Note: Private Admin Login & Route Protection

- **Route:** `/admin` (unauthenticated login) → `/admin/dashboard`, `/admin/users`, `/admin/verification-queue`, `/admin/audit-log`, `/admin/ai-monitoring` (server-verified Admin only).
- **Security Rules:** No public Admin registration; `app_metadata.role === "admin"` verified server-side (`getVerifiedAdminSession()` + `src/middleware.ts` + `src/app/admin/layout.tsx`); initial admin provisioned via `frontend/scripts/provision-admin.ts`.
- **Logout:** `POST /api/admin/logout` invalidates the Supabase Auth session and redirects to `/admin`.
