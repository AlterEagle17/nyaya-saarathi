# My Cases

- **Stitch Screen:** 07 — My Cases (`node_11639206522153147684`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/07-my-cases.html`
- **Route:** `/advocate/cases`

## 1. Purpose
Display all formally accepted Active Case Workspaces for the advocate with quick filtering and navigation into each Case Workspace.

## 2. Main Responsibilities
- Filter cases (`All Active Cases`, `Evidence Review Pending`, `Drafting / Other`).
- Search cases by title, client name, case ID, or forum.
- Display case status badge, Case ID (`CASE-2026-...`), matter title, client name, forum, next hearing date, and pending evidence count.
- Navigate to `/advocate/cases/[caseId]`.

## 3. UI Sections
1. Header, Search Input & Filter Tabs.
2. Active Cases List Card (`divide-y`) with `Open Case Workspace` action buttons.

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`Search`, `Briefcase`, `ArrowRight`)

## 5. User Interactions
- Switch filter tabs and type search queries.
- Click `Open Case Workspace` to enter `/advocate/cases/[caseId]`.

## 6. Data Required
- `AdvocateCaseItem[]` from `src/features/advocate/portal-store.ts` (`loadAdvocateCases`).

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`My Cases`), Dashboard, Request Details / Message Conversation (after Stage 2 acceptance).
- Outbound: `/advocate/cases/[caseId]`.

## 8. Dependencies on Other Advocate Portal Features
- Displays cases created via Stage 2 acceptance in `/advocate/requests/[requestId]` or `/advocate/messages/[conversationId]`.

## 9. Responsive Behavior
- Filter tabs wrap cleanly; case rows stack action buttons on mobile.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted demo cases).
