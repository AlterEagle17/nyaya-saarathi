# Notifications

- **Stitch Screen:** 15 — Notifications (`node_10296248691013956631`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/15-notifications.html`
- **Route:** `/advocate/notifications`

## 1. Purpose
Provide a centralized feed of advocate notifications across Requests, Messages, Cases, and Verification updates.

## 2. Main Responsibilities
- Filter notifications by category (`All`, `Requests`, `Messages`, `Cases`, `Verification`).
- Mark individual notifications or all notifications as read (persisted in `localStorage`).
- Navigate directly to the relevant request, conversation, case, or verification page.

## 3. UI Sections
1. Header with `Mark all as read` action.
2. Category Filter Tabs.
3. Notification Feed List (`divide-y`).

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`Bell`, `CheckCheck`, `ArrowRight`)

## 5. User Interactions
- Filter by category.
- Mark single notification or all notifications as read.
- Click notification link to open target route.

## 6. Data Required
- `AdvocateNotificationRecord[]` (`DEFAULT_ADVOCATE_NOTIFICATIONS`) from `src/features/advocate/portal-store.ts`.

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`Notifications`), Header Notification dropdown.
- Outbound: `/advocate/requests/[requestId]`, `/advocate/messages/[conversationId]`, `/advocate/cases/[caseId]`, `/advocate/verification`.

## 8. Dependencies on Other Advocate Portal Features
- Links to all primary Advocate Portal workflows.

## 9. Responsive Behavior
- Filter tabs wrap; notification items stack action links on mobile.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted read state).
