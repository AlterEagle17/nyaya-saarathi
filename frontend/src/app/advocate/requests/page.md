# Incoming Requests

- **Stitch Screen:** 03 — Incoming Requests (`node_3267919630190930461`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/03-incoming-requests.html`
- **Route:** `/advocate/requests`

## 1. Purpose
Provide advocates with a clear queue of incoming client legal requests, strictly separating Stage 1 (Conversation Request) from Stage 2 (Formal Case Acceptance).

## 2. Main Responsibilities
- Filter incoming requests by workflow stage (`All Requests`, `New Conversation Request`, `Conversation Accepted`, `Awaiting Stage 2 Decision`, `Case Accepted`, `Rejected / Withdrawn`).
- Search requests by client name, request ID, or matter title.
- Display each request's Stage badge, Request ID (`NS-2026-...`), matter title, client location, practice area, approved Case Document version, and evidence file count.
- Route advocates to either `/advocate/requests/[requestId]` for Stage 1/Stage 2 review or `/advocate/messages/[conversationId]` when a conversation is already open.

## 3. UI Sections
1. Stage 1 vs Stage 2 Filter Tabs & Search Bar.
2. Requests List Card (`divide-y`) with status badges, metadata, and stage-appropriate action buttons.

## 4. Components Required
- `AdvocateLayout` (shared via `src/app/advocate/layout.tsx`)
- `StatusBadge` (`src/components/common/StatusBadge.tsx`)
- Lucide React icons (`Search`, `FileText`, `MessageSquare`, `ArrowRight`, `Inbox`)

## 5. User Interactions
- Click filter tabs to narrow requests by Stage 1 / Stage 2 status with dynamic counts.
- Type in search input to filter by client name, title, or request ID.
- Click action button to open Request Details (`/advocate/requests/[requestId]`) or Message Conversation (`/advocate/messages/[conversationId]`).

## 6. Data Required
- `AdvocateRequestItem[]` from `src/features/advocate/portal-store.ts` (`loadAdvocateRequests`).

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`Incoming Requests`), Dashboard incoming requests card.
- Outbound: `/advocate/requests/[requestId]` (Review & Decide), `/advocate/messages/[conversationId]` (Open Chat), `/advocate/cases/[caseId]` (when Stage 2 accepted).

## 8. Dependencies on Other Advocate Portal Features
- Reflects Stage 1 and Stage 2 status updates made in `/advocate/requests/[requestId]` and `/advocate/messages/[conversationId]`.

## 9. Responsive Behavior
- Filter tabs wrap cleanly; request rows stack action buttons below metadata on mobile screens.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted demo requests; no live Supabase backend).
