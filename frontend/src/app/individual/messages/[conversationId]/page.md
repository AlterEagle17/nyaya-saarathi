# Individual Message Conversation Specification (Page 18)

## 1. Page Purpose
Display a conversation thread between the Individual User and a selected advocate, linked to its corresponding legal request, with a demo message composer.

## 2. Route
- **Route:** `/individual/messages/[conversationId]`
- **File:** `frontend/src/app/individual/messages/[conversationId]/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 18 — Individual Message Conversation` (`node_6108266959804002564`, `18-message-conversation.html`)

## 4. Main Sections
1. **Back Navigation & Conversation Header:** Returns to `/individual/messages`; displays advocate initials, name, and link to `/individual/requests/[requestId]`.
2. **Message History:** Displays advocate and user message bubbles with timestamps.
3. **Message Composer:** File attachment picker, message input, and `Send` button with explicit frontend demo notice.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts`.
- Icons: `lucide-react` (`ArrowLeft`, `Paperclip`, `Send`, `X`).

## 6. Interactions
- Opening a thread clears its local unread count.
- Send a message or attach a filename locally in React state + `localStorage`.

## 7. Navigation Destinations
- `/individual/messages`
- `/individual/requests/[requestId]`

## 8. State and Data Requirements
- Reads and updates `PortalMessageThread[]` in `localStorage` (`ns_portal_messages_v1`).

## 9. Mock Data Limitations
- Messages are stored locally in browser `localStorage` and clearly labeled as frontend demo behavior (not delivered remotely).

## 10. Future Backend Integration Requirements
- Persist messages in Supabase PostgreSQL and stream updates via Supabase Realtime.
