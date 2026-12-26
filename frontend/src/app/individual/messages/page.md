# Messages Inbox Specification (Page 17)

## 1. Page Purpose
Provide Individual Users with an inbox of Stage 1 and Stage 2 conversations with advocates, including search, unread counts, and empty state preview.

## 2. Route
- **Route:** `/individual/messages`
- **File:** `frontend/src/app/individual/messages/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 17 — Messages Inbox` (`node_5176079540523703100`, `17-messages-inbox.html`)

## 4. Main Sections
1. **Search & Preview Toggle Bar:** Search by advocate name, Request ID, or case title; toggle empty state preview.
2. **Conversations List / Empty State:** Displays advocate initials, name, Request ID, last message preview, date, and unread count badge.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts` (`loadMessageThreads`).
- Icons: `lucide-react` (`Search`, `MessageSquare`).

## 6. Interactions
- Filter conversations by search query.
- Toggle empty state preview.
- Open a conversation thread at `/individual/messages/[conversationId]`.

## 7. Navigation Destinations
- `/individual/messages/[conversationId]`

## 8. State and Data Requirements
- Reads `PortalMessageThread[]` from `localStorage` (`ns_portal_messages_v1`).

## 9. Mock Data Limitations
- Displays illustrative demo conversations; Supabase Realtime messaging is not connected.

## 10. Future Backend Integration Requirements
- Fetch user's authorized conversations from `backend/database_service` and subscribe via Supabase Realtime.
