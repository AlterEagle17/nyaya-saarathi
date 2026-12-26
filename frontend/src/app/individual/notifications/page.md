# Notifications Specification (Page 19)

## 1. Page Purpose
Provide a centralized notifications center synced with the shared portal header badge, allowing users to filter updates, mark items read, and jump to relevant requests, messages, or documents.

## 2. Route
- **Route:** `/individual/notifications`
- **File:** `frontend/src/app/individual/notifications/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 19 — Notifications` (`node_12497977055672774554`, `19-notifications.html`)

## 4. Main Sections
1. **Filter Tabs & Mark All Bar:** Category filters (`All`, `Unread`, `Request Updates`, `Advocate Responses`, `Messages`, `Document Updates`) and `"Mark All as Read"` button.
2. **Notifications List:** Unread indicator dot, title, description, timestamp, category, and action link.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts` (`loadPortalNotifications`, `savePortalNotifications`, `NOTIFICATIONS_EVENT`).

## 6. Interactions
- Filter notifications by category or unread status.
- Mark individual notifications or all notifications as read, syncing the header bell badge via `NOTIFICATIONS_EVENT`.

## 7. Navigation Destinations
- `/individual/ai/final-approval`
- `/individual/messages/[conversationId]`
- `/individual/requests/[requestId]`

## 8. State and Data Requirements
- Shares `ns_portal_notifications_v1` in `localStorage` with `PortalShell.tsx`.

## 9. Mock Data Limitations
- Notifications are illustrative demo items stored locally in the browser.

## 10. Future Backend Integration Requirements
- Fetch and acknowledge notifications via `backend/database_service` (`GET /api/v1/notifications`, `PATCH /api/v1/notifications/read`).
