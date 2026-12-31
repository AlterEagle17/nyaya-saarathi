# Case Workspace (with Scoped AI Case Assistant)

- **Route:** `/advocate/cases/[caseId]`

## 1. Purpose
Provide a unified, document-centric Active Case Workspace where the advocate manages a formally accepted Stage 2 case, inspects documents and evidence, tracks tasks and hearings, communicates with the client, and uses the case-scoped **AI Case Assistant** (kept strictly separate from the independent AI Legal Workspace at `/advocate/ai/workspace`).

## 2. Layout & Sticky Case Navigation Architecture
- Uses natural main-page scrolling without nested scrollbars or fixed-height clipping containers.
- **Unified Primary Ink Sticky Case Navigation Header (`sticky top-0 z-20`):**
  - `PortalShell` omits the global top navbar (`Advocate Portal`, `Frontend Demo UI`, Notifications, Profile) on `/advocate/cases/[caseId]` and its document/evidence viewer subroutes (`/advocate/cases/*`), while keeping the dark Advocate Sidebar unchanged and preserving the global navbar on `/advocate/cases` (My Cases) and all other Advocate Portal pages.
  - `PortalShell` removes `<main>` outer padding on `/advocate/cases/[caseId]` so the Case Navigation Header sits flush at the very top (`top-0`) next to the sidebar.
  - Uses a unified **Primary Ink (`#17212B`)** opaque surface synchronized with the dark Advocate Sidebar (`bg-ink`, `border-white/10`, `bg-cobalt` `#315CFF` active state, `hover:bg-white/[0.08]` inactive hover) and subtle elevation shadow when stuck (`isStuck`).
  - Combines **Row 1 (Case Identity)** — `Back to My Cases`, Case ID, Lime Green (`#C8E6A0`) status badge, white case title, muted light client/case metadata, and **Message Client** button — with **Row 2 (Workspace Tabs)** — **Overview**, **Documents**, **Evidence**, **AI Case Assistant**, and **Tasks & Hearings** using Cobalt Blue (`#315CFF`) for the active tab and light grey/white for inactive tabs.
  - Compacts Row 1 vertical padding smoothly and adds a subtle elevation shadow when stuck during scroll, without hiding case identity or navigation options.

## 3. Tab Responsibilities
- **Overview:** Two-column working summary:
  - *Left (Main Case Information):* Readable Case Summary, Client-Approved Case Document with **View Document**, and compact Case Details.
  - *Right (Actionable Case Updates):* Pending Evidence Reviews (amber priority with **Inspect**), Next Upcoming Hearing, and Outstanding Tasks with completion checkboxes.
- **Documents:** Client-approved document list (name, type, version, approval status, **View** and **Download** actions) paired with an inline document preview reader.
- **Evidence:** Clean exhibit list (filename, exhibit label, file type, verification status, **Inspect** action) opening one selected evidence item at a time with `ConfirmDialog`-backed verification actions (**Mark as Verified**, **Request More Information**, **Mark as Rejected**).
- **AI Case Assistant:** Case-scoped split workspace with conversation left, authorized case document/evidence context and source references right, and clear separation between `Demo AI Suggestion` outputs and advocate decisions.
- **Tasks & Hearings:** Practical task manager (inline task creation, completion checkboxes, deadlines) and upcoming hearings list (date/time, court/authority, notes).

## 4. Data & Persistence
- `AdvocateCaseItem[]` from `src/features/advocate/portal-store.ts` (`loadAdvocateCases`, `saveAdvocateCases` in `localStorage`).
- Demo AI suggestions and local storage persistence are clearly labeled; no backend schema or live LLM integration is claimed.
