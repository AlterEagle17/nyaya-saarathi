# AI Legal Consultation Specification (Page 03)

## 1. Page Purpose
Provide an interactive conversational workspace where Individual Users describe their legal issue in plain language and answer adaptive AI follow-up questions (combining Page 03 and Page 04 into a single route).

## 2. Route
- **Route:** `/individual/ai/consultation` (supports `?conv=<conversation-id>`)
- **File:** `frontend/src/app/individual/ai/consultation/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 03 — AI Legal Consultation` (`node_6023641656858123344`, `03-describe-issue.html`)

## 4. Main Sections
1. **4-Stage Workflow Stepper:** `AiWorkflowStepper` with Step 1 (`Describe Your Issue`) active.
2. **Scrollable Conversation Thread:** Displays AI assistant messages, user statements, attached file chips, typing indicator, and ready-for-draft action links.
3. **Sticky Bottom Composer:** Quick link to `/individual/ai/proof-upload?conv=<id>`, file attachment picker (`.pdf,.jpg,.jpeg,.png`), multi-line textarea (`Enter` to send), and `Send` button.
4. **Collapsible Recent Conversations Panel:** Desktop right sidebar and mobile drawer with internal scrolling, `New Conversation`, and per-item three-dot menu (`Pin`/`Unpin Conversation`, `Delete Conversation` with `ConfirmDialog`).

## 5. UI Components
- Shared: `AiWorkflowStepper`, `IndividualLayout` → `PortalShell` + `IndividualSidebar`.
- Icons: `lucide-react` (`Scale`, `Send`, `Paperclip`, `Upload`, `Plus`, `ChevronLeft`, `ChevronRight`, `FileText`, `ArrowRight`, `X`).

## 6. User Interactions
- Send issue description and answer adaptive follow-up questions (dates/written communication, supporting proofs/requested relief).
- Attach files directly from the composer or navigate to Supporting Proof Upload.
- Switch between recent conversations, pin/unpin conversations (pinned items stay at the top), or delete conversations with confirmation.
- Create a new conversation or navigate to Supporting Proof Upload.

## 7. Navigation Destinations
- `/individual/ai/proof-upload?conv=<id>`
- `/individual/ai/document-draft?conv=<id>`
- `/individual/ai/assistant`
- `/individual/documents`

## 8. Required State and Data
- Reads/writes `AiConversation[]` in `localStorage` (`ns_ai_conversations_v1`, `ns_ai_active_conv_v1`).

## 9. Mock Data
- Simulated adaptive follow-up responses and pre-seeded demo conversations (`conv-1`, `conv-2`, `conv-3`) clearly operating in frontend demo mode.

## 10. Future Backend Integration Requirements
- Connect message submission to `backend/ai_service` (`POST /api/v1/chat`) and persist conversation history in Supabase PostgreSQL.
