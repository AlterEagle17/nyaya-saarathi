# Case Document Review Specification (Page 08)

## 1. Page Purpose
Provide a spacious, document-centric **Case Document Review** experience where Individual Portal users review an AI case summary, verify key facts, edit structured legal document sections in a clean editor, and explicitly approve the final content before generating a single final PDF.

## 2. Route
- **Route:** `/individual/ai/final-approval` (list view) and `/individual/ai/final-approval?conv=<conversation-id>` (4-stage legal document review workspace)
- **Files:**
  - `frontend/src/app/individual/ai/final-approval/page.tsx`
  - `frontend/src/features/individual/CaseDocumentWorkspace.tsx`

## 3. Main Views & 4-Stage Review Flow
1. **Case Document List View (`/individual/ai/final-approval`):**
   - Table listing all prepared case documents from `ai-workflow-store.ts` (`Case ID`, `Case Title`, `Last Updated`, `Approval Status`, `View`, `Delete` with `ConfirmDialog`).
2. **4-Stage Case Document Workspace (`/individual/ai/final-approval?conv=<id>`):**
   - **Header & 4-Stage Navigation:** Displays Case ID, Case Title, current document status (`Pending Review`, `Approved / Generated`, or `Revision Pending Approval`), `Back to My Legal Requests`, and horizontal 4-stage navigation (`1. AI Summary`, `2. Key Facts`, `3. Document Review`, `4. Final Approval`).
   - **Stage 1 — AI Summary:** Clean, full-width readable summary (case overview, main issue, parties involved, important facts, dates & amounts, requested resolution) with **Edit Case Information**.
   - **Stage 2 — Key Facts:** Structured, low-clutter layout grouping incident details, dates & amounts, communication/previous actions, supporting evidence (with `FilePreviewModal` preview), and relief requested — distinguishing user-provided facts, AI-extracted values, and missing information requiring input.
   - **Stage 3 — Document Review:** Spacious legal-document editor with **Edit Mode** and **Document Preview Mode** toggle across all 8 sections (`Document Title`, `Parties Involved`, `Background and Facts`, `Chronology of Events`, `Legal Grounds`, `Supporting Evidence References`, `Relief Requested`, `Closing Section`), featuring **Edit**, **Save**, **Cancel**, and an **Unsaved changes** indicator without generating a PDF.
   - **Stage 4 — Final Approval:** Final review summary, missing-information warnings, accuracy confirmation checkbox, and **APPROVE & GENERATE PDF** (`ConfirmDialog`). Generates one final PDF from the latest approved content (`generateApprovedCasePdfBlob`), provides **Preview Generated PDF** (`FilePreviewModal`) and **Download PDF**, and reuses the existing PDF unless content is later edited.
   - **Sticky Bottom Action Bar:** Contextual stage actions (`Previous`, `Save Changes`, `Continue`, `Approve & Generate PDF` / `Preview & Download`).

## 4. Required State and Data
- Reads, updates, and deletes `AiConversation` and `AiDraft` entries in `localStorage` via `ai-workflow-store.ts`, and syncs approved folders via `approveCaseAndCreateFolder` in `portal-store.ts`.

## 5. Mock / Demo Behavior
- AI summary, key-point extraction, and legal-provision suggestions are local deterministic demo helpers clearly labeled as demo output (not legally verified). PDF generation produces a local browser `Blob` PDF from the latest approved sections.
