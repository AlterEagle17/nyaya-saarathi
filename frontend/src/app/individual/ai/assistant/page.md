# AI Legal Assistant Specification (Page 02)

## 1. Page Purpose
Serve as the entry point to the Individual User AI-assisted legal case preparation workflow, allowing users to start a new legal request, resume an existing draft, and navigate through the 6-step preparation journey.

## 2. Route
- **Route:** `/individual/ai/assistant`
- **File:** `frontend/src/app/individual/ai/assistant/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 02 — AI Legal Assistant` (`node_17220544041576196183`, `02-ai-assistant.html`)

## 4. Main Sections
1. **Guided AI Case Preparation Banner:** Dark Ink (`#17212B`) hero card with `"Start New Legal Request"` primary Cobalt CTA and `"Resume Case 001 Draft"` secondary action.
2. **6-Step Preparation Workflow Grid:** Cards for Steps 1–6 (`Describe Your Issue`, `AI Follow-up Questions`, `Supporting Proof Upload`, `AI Proof Analysis`, `Case Document Draft`, `Final Approval`).
3. **Your AI Case Preparations:** List of active and approved AI case preparations loaded from shared workflow state.
4. **Preparation Aid Notice:** Advisory disclaimer clarifying that AI helps organize facts and does not provide legal advice or document authentication.

## 5. UI Components
- Shared layout: `IndividualLayout` → `PortalShell` + `IndividualSidebar`.
- Icons: `lucide-react` (`Scale`, `PlusCircle`, `ArrowRight`, `FileEdit`, `HelpCircle`, `Upload`, `ClipboardCheck`, `FileText`, `CheckCircle2`, `Info`).
- State store: `ai-workflow-store.ts` (`loadAiConversations`, `createNewAiConversation`, `saveAiConversations`).

## 6. User Interactions
- Click `"Start New Legal Request"` to create a new conversation entry and navigate to `/individual/ai/consultation?conv=<id>`.
- Click `"Resume Case 001 Draft"` or any preparation row action to jump directly to the relevant step with `?conv=<id>`.

## 7. Navigation Destinations
- `/individual/ai/consultation`
- `/individual/ai/proof-upload`
- `/individual/ai/proof-analysis`
- `/individual/ai/document-draft`
- `/individual/ai/final-approval`
- `/individual/documents`
- `/individual/find-advocate`

## 8. Required State and Data
- Reads and writes `AiConversation[]` in `localStorage` (`ns_ai_conversations_v1`, `ns_ai_active_conv_v1`).

## 9. Mock Data
- Uses `DEFAULT_AI_CONVERSATIONS` (`conv-1`, `conv-2`, `conv-3`) as illustrative demo data when no user-created conversations exist.

## 10. Future Backend Integration Requirements
- Load user's AI case preparations from `backend/database_service` and persist new sessions in Supabase PostgreSQL.
