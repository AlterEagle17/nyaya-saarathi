# Case Document Review Specification (Page 08)

## 1. Page Purpose
Provide a centralized **Case Document Review** module where Individual Portal users can browse all prepared case documents, open a two-column AI-assisted document editing workspace, and explicitly approve finalized case documents.

## 2. Route
- **Route:** `/individual/ai/final-approval` (list view) and `/individual/ai/final-approval?conv=<conversation-id>` (dedicated case document workspace)
- **Files:**
  - `frontend/src/app/individual/ai/final-approval/page.tsx`
  - `frontend/src/features/individual/CaseDocumentWorkspace.tsx`

## 3. Main Views & Sections
1. **Case Document List View (default `/individual/ai/final-approval`):**
   - Clean table listing all prepared case documents from `ai-workflow-store.ts`.
   - Columns: `Case ID` (`Case-001`, `Case-002`, etc.), `Case Title`, `Last Updated`, `Approval Status` (`Pending Approval` or `Approved`), and `Actions` (`View`, `Delete`).
   - `View` opens the dedicated Case Document Workspace for the selected case.
   - `Delete` triggers a `ConfirmDialog` before removing the case document from local store state.
   - Empty state directs users to `/individual/ai/assistant` when no prepared documents exist.
2. **Case Document Workspace (`/individual/ai/final-approval?conv=<id>`):**
   - **Header:** `Back to List` navigation, Case ID, Approval Status badge, document title, and `Demo AI Document Editor` label.
   - **Left Panel (60% width on desktop) — AI Document Assistant:** Conversational interface for requesting corrections, additions, removals, or rewrites in natural language. Displays conversation history and applies demo edits directly to the live document draft.
   - **Right Panel (40% width on desktop) — Document Preview:** Independently scrollable structured legal document preview showing `Parties Involved`, `Background & Facts`, `Chronology`, `Supporting Evidence`, and `Requested Resolution`.
   - **Anchored Approval Footer:** Prominent `Approve and Confirm` action anchored at the bottom of the workspace. Opens `ConfirmDialog` before calling `approveCaseAndCreateFolder` to set `approved: true`, `stage: "Approved"`, assign a sequential `CASE-XXX` Case ID, and idempotently create/update the corresponding case folder in My Documents (preserving uploaded proofs separately). Displays post-approval links to open the new folder in `/individual/documents/<caseId>` or proceed to `/individual/find-advocate?caseId=<caseId>`.

## 4. UI Components
- Shared: `ConfirmDialog` (`@/components/common/ConfirmDialog`), `IndividualLayout` → `PortalShell` + `IndividualSidebar`.
- Feature: `CaseDocumentWorkspace` (`@/features/individual/CaseDocumentWorkspace`).
- Icons: `lucide-react` (`ArrowLeft`, `CheckCircle2`, `Eye`, `FileText`, `Send`, `Trash2`).

## 5. Required State and Data
- Reads, updates, and deletes `AiConversation` entries (`draft`, `approved`, `stage`, `timestamp`) in `localStorage` via `ai-workflow-store.ts`.

## 6. Mock / Demo Behavior
- Document editing instructions in the AI Document Assistant are handled by a local deterministic demo parser (`applyDemoDocumentInstruction`) clearly labeled as `Demo AI Document Assistant` / `Demo AI Document Editor`. No live LLM or backend persistence is claimed.

## 7. Future Backend Integration Requirements
- Persist approved case document versions and revision history via `backend/database_service` and store generated artifacts in private Supabase Storage.
