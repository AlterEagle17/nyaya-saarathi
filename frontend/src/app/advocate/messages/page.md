# Messages Inbox

- **Stitch Screen:** 05 — Messages Inbox (`node_1643884284603780554`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/05-messages-inbox.html`
- **Route:** `/advocate/messages`

## 1. Purpose
Provide advocates with a centralized inbox of client conversations separated into Stage 1 (Pre-Engagement) and Stage 2 (Active Cases).

## 2. Main Responsibilities
- Filter conversations by stage (`All Conversations`, `Stage 1: Pre-Engagement`, `Stage 2: Active Cases`).
- Search threads by client name, related request/case ID, or matter title.
- Show unread indicator badges, stage pills, latest message preview, and timestamp.
- Open any conversation thread at `/advocate/messages/[conversationId]`.

## 3. UI Sections
1. Stage Filter Tabs & Search Input.
2. Conversation Thread List (`divide-y`) with client avatar initials, stage badge, unread count, and preview text.

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`Search`, `MessageSquare`)

## 5. User Interactions
- Filter threads by Stage 1 / Stage 2 tabs.
- Search threads in real time.
- Click any row to open `/advocate/messages/[conversationId]`.

## 6. Data Required
- `AdvocateMessageThread[]` from `src/features/advocate/portal-store.ts` (`loadAdvocateThreads`).

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`Messages`), Dashboard messages card, Request Details (`Open Message Conversation`).
- Outbound: `/advocate/messages/[conversationId]`.

## 8. Dependencies on Other Advocate Portal Features
- Reflects new Stage 1 threads created in `/advocate/requests/[requestId]` and Stage 2 transitions.

## 9. Responsive Behavior
- Filter tabs and search bar stack cleanly on mobile; thread rows truncate previews gracefully.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted demo threads).
