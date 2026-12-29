# AI Legal Assistant — Conversation History

- **Route:** `/individual/ai/history` (`frontend/src/app/individual/ai/history/page.tsx`)

## 1. Purpose
Displays the complete list of all saved AI case preparation conversations (both Custom Case and Predefined Case workflows) so users can inspect preparation progress and resume any conversation at its current workflow step.

## 2. Displayed Fields
- **Case ID:** Conversation identifier (`conv.id`).
- **Case Title:** Draft title or conversation title.
- **Type:** `Custom`, `Predefined`, or `Consultation`.
- **Legal Category:** Selected or inferred legal category.
- **Last Updated:** Saved timestamp (`conv.timestamp`).
- **Status:** Preparation status (`Draft`, `In Progress`, `Document Ready`, or `Approved`).
- **Action:**
  - `Continue →` link using `getConversationResumeHref` to restore the conversation at its appropriate step (`consultation`, `proof-analysis`, `document-draft`, or `final-approval`) while preserving uploaded proofs and draft data.
  - `Delete` (`Trash2` icon button with `"Delete conversation"` tooltip) opening `ConfirmDialog` (`Cancel` / `Delete`) to remove only the selected conversation from `ai-workflow-store.ts` via `deleteAiConversation` and safely update the active conversation pointer if needed.

## 3. Data & Isolation
- Reads exclusively from `loadAiConversations()` in `frontend/src/features/individual/ai-workflow-store.ts`.
- Remains completely separate from `My Legal Requests` (`/individual/requests`) and advocate-submitted case records.
