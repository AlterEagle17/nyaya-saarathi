# Incoming Request Details

- **Stitch Screen:** 04 — Incoming Request Details (`node_947627290117543700`)
- **Route:** `/advocate/requests/[requestId]`

## 1. Purpose
Allow the advocate to inspect a client-approved Case Document and shared supporting evidence, then make separate Stage 1 (Conversation) and Stage 2 (Formal Case) decisions.

## 2. Main Responsibilities
- Display the client-approved Case Document (`DOC-NS-...`), parties & jurisdiction, chronology of events with verification tags (`Confirmed`, `Inferred`, `Unverified`), and shared supporting evidence cards.
- Enforce two-stage workflow separation:
  - **Stage 1 — Conversation Decision:** Accept Conversation (opens secure messaging without creating an Active Case) or Reject Conversation with optional reason.
  - **Stage 2 — Formal Case Decision:** Locked until Stage 1 conversation is accepted; once unlocked, allows Formal Case Acceptance (creates an Active Case Workspace in `portal-store.ts`) or Stage 2 Case Rejection.

## 3. UI Sections
1. Top Back Navigation & Request Header.
2. Left 8-Column Panel: Client-Approved Case Document, Parties & Jurisdiction, Chronology of Events, Supporting Evidence Shared (3+ files linking to Evidence Viewer when a case exists or previewing file metadata).
3. Right 4-Column Aside:
   - Stage 1 — Conversation Decision card (Accept Conversation, optional rejection reason, Reject Conversation, Open Message Conversation link).
   - Stage 2 — Formal Case Decision card (locked note when Stage 1 not accepted, conflict-of-interest confirmation, Accept Formal Case, Reject Case Stage 2, Open Case Workspace link).

## 4. Components Required
- `AdvocateLayout` (shared via `src/app/advocate/layout.tsx`)
- `ConfirmDialog` (`src/components/common/ConfirmDialog.tsx`) for rejecting conversation or formal case
- `StatusBadge` (`src/components/common/StatusBadge.tsx`)
- Lucide React icons (`ArrowLeft`, `FileText`, `ShieldCheck`, `MessageSquare`, `Briefcase`, `CheckCircle2`, `Lock`, `ExternalLink`)

## 5. User Interactions
- Accept Conversation (Stage 1): updates request status in `localStorage`, creates/activates message thread if needed, and reveals `Open Message Conversation` link (`/advocate/messages?conversationId=...`).
- Reject Conversation (Stage 1): confirms via `ConfirmDialog`, records optional rejection reason, and marks request rejected.
- Accept Case (Stage 2): requires conflict-of-interest confirmation checkbox and `ConfirmDialog` confirmation, creates a new `AdvocateCaseItem` in `portal-store.ts`, updates the linked conversation to `Stage 2 Active Case` while preserving messages, updates request status to `Case Accepted (Stage 2)`, and navigates directly to `/advocate/cases/[caseId]`.
- Reject Case (Stage 2): confirms via `Dialog` with optional rejection reason and marks Stage 2 declined without creating a case.

## 6. Data Required
- `AdvocateRequestItem` (`loadAdvocateRequests`, `saveAdvocateRequests`)
- `AdvocateMessageThread` (`loadAdvocateThreads`, `saveAdvocateThreads`)
- `AdvocateCaseItem` (`loadAdvocateCases`, `saveAdvocateCases`)

## 7. Navigation Connections
- Inbound: `/advocate/requests`, `/advocate/dashboard`.
- Outbound: `/advocate/requests` (back), `/advocate/messages?conversationId=...`, `/advocate/cases/[caseId]`.

## 8. Dependencies on Other Advocate Portal Features
- Directly feeds `/advocate/messages` (Stage 1) and `/advocate/cases/[caseId]` (Stage 2).

## 9. Responsive Behavior
- Desktop: 12-column grid (8 cols document + 4 cols sticky decision aside).
- Mobile/Tablet: Stacks decision cards below the approved Case Document.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted demo state; no live backend).
