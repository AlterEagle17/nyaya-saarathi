# Supporting Proof Upload Specification (Page 05)

## 1. Page Purpose
Allow Individual Users to upload supporting evidence (invoices, warranty cards, agreements, emails, screenshots) for their active AI legal consultation while preserving the conversation context.

## 2. Route
- **Route:** `/individual/ai/proof-upload` (supports `?conv=<conversation-id>`)
- **File:** `frontend/src/app/individual/ai/proof-upload/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 05 — Supporting Proof Upload` (`node_4102403957986824571`, `05-proof-upload.html`)

## 4. Main Sections
1. **4-Stage Workflow Stepper:** `AiWorkflowStepper` with Step 2 (`Upload Supporting Proofs`) active and Step 1 linked back to the same consultation.
2. **AI Explanation Card:** Displays active consultation title badge and suggested proof chips.
3. **Post-Upload Return Banner:** Confirms attached files and offers a direct link back to the consultation.
4. **Drag-and-Drop Upload Zone:** Accepts `.pdf`, `.jpg`, `.jpeg`, and `.png` up to 10 MB per file with validation feedback.
5. **Uploaded Documents List:** Displays attached filenames, file type badges, status (`Ready`), and `Remove` action.
6. **Footer Actions:** `Back to Consultation` and `Analyze Uploaded Proofs`.

## 5. UI Components
- Shared: `AiWorkflowStepper`, `IndividualLayout` → `PortalShell` + `IndividualSidebar`.
- Icons: `lucide-react` (`Bot`, `CloudUpload`, `FolderOpen`, `CheckCircle2`, `ArrowLeft`, `ArrowRight`).

## 6. User Interactions
- Drag and drop or browse files; validate extension and size.
- Remove attached files from the active consultation.
- Navigate back to the same consultation or forward to AI Proof Analysis.

## 7. Navigation Destinations
- `/individual/ai/consultation?conv=<id>`
- `/individual/ai/proof-analysis?conv=<id>`

## 8. Required State and Data
- Reads/updates `files` on the active `AiConversation` in `localStorage`.

## 9. Mock Data
- File metadata is stored locally in the demo session; actual binary uploads are not sent to a server.

## 10. Future Backend Integration Requirements
- Upload files to private Supabase Storage (`documents` bucket) and record metadata via `backend/database_service`.
