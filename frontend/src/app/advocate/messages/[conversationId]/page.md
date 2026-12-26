# Message Conversation

- **Stitch Screen:** 06 — Message Conversation (`node_15860004532039437238`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/06-message-conversation.html`
- **Route:** `/advocate/messages/[conversationId]`

## 1. Purpose
Enable secure two-way client messaging and provide a separate Stage 2 Formal Case Decision panel for Stage 1 conversations.

## 2. Main Responsibilities
- Display the client conversation header with stage badge (`Stage 1 Conversation` or `Stage 2 Active Case`).
- Render chronological chat messages with attachments and allow sending new replies persisted in `localStorage`.
- Mark thread as read on open.
- Display the separate **Stage 2 Formal Case Engagement** panel on the right for Stage 1 threads:
  - Requires conflict-of-interest checkbox confirmation before `Accept Formal Case` is enabled.
  - Accepting creates an Active Case Workspace in `portal-store.ts` and reveals `Open Case Workspace`.
  - Rejecting uses `ConfirmDialog` and marks the linked request as Stage 2 Declined.
- For Stage 2 Active Case threads, link directly to `/advocate/cases/[caseId]`.

## 3. UI Sections
1. Top Back Navigation.
2. Left 8-Column Panel: Chat Header, Scrollable Message Thread, Reply Input Form.
3. Right 4-Column Aside: Stage 2 Formal Case Engagement Decision Panel (or Active Case Workspace link when already accepted).

## 4. Components Required
- `AdvocateLayout` (shared)
- `ConfirmDialog` (`src/components/common/ConfirmDialog.tsx`)
- Lucide React icons (`ArrowLeft`, `Send`, `Paperclip`, `Briefcase`, `CheckCircle2`)

## 5. User Interactions
- Send a new message in the chat thread.
- Toggle conflict-of-interest confirmation checkbox.
- Accept Formal Case (Stage 2) or Reject Case (Stage 2) via confirmation dialog.

## 6. Data Required
- `AdvocateMessageThread[]` (`loadAdvocateThreads`, `saveAdvocateThreads`)
- `AdvocateRequestItem[]` (`loadAdvocateRequests`, `saveAdvocateRequests`)
- `AdvocateCaseItem[]` (`loadAdvocateCases`, `saveAdvocateCases`)

## 7. Navigation Connections
- Inbound: `/advocate/messages`, `/advocate/requests/[requestId]`, `/advocate/cases/[caseId]`.
- Outbound: `/advocate/messages` (back), `/advocate/cases/[caseId]` (Open Case Workspace).

## 8. Dependencies on Other Advocate Portal Features
- Synchronizes Stage 2 decisions with `/advocate/requests` and `/advocate/cases`.

## 9. Responsive Behavior
- Desktop: 12-column grid (8 cols chat + 4 cols Stage 2 aside).
- Mobile/Tablet: Stacks Stage 2 panel below chat thread.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted demo messaging and Stage 2 engagement).
