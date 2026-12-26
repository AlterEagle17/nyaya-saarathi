# AI Proof Analysis Results Specification (Page 06)

## 1. Page Purpose
Display preliminary AI readability and relevance analysis for the supporting proofs uploaded in Step 2 while keeping the active consultation context intact.

## 2. Route
- **Route:** `/individual/ai/proof-analysis` (supports `?conv=<conversation-id>`)
- **File:** `frontend/src/app/individual/ai/proof-analysis/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 06 — AI Proof Analysis Results` (`node_2711357184711113963`, `06-proof-analysis.html`)

## 4. Main Sections
1. **4-Stage Workflow Stepper:** `AiWorkflowStepper` with Step 3 (`Review AI Proof Analysis`) active and Steps 1–2 linked back.
2. **Preliminary AI Analysis Notice:** Dark Ink disclaimer banner clearly labeling illustrative demo results and clarifying that AI does not establish document authenticity.
3. **Proof Analysis Cards:** Per-file cards showing filename, readability, demo relevance badge, AI observations, missing info/inconsistencies, and recommended next action.
4. **Footer Actions:** `Back to Proof Upload` and `Continue to Draft Document`.

## 5. UI Components
- Shared: `AiWorkflowStepper`, `IndividualLayout` → `PortalShell` + `IndividualSidebar`.
- Icons: `lucide-react` (`Info`, `ArrowLeft`, `ArrowRight`).

## 6. User Interactions
- Return to Supporting Proof Upload (`?conv=<id>`) to add or remove proofs.
- Continue forward to Case Document Draft (`?conv=<id>`).

## 7. Navigation Destinations
- `/individual/ai/consultation?conv=<id>`
- `/individual/ai/proof-upload?conv=<id>`
- `/individual/ai/document-draft?conv=<id>`

## 8. Required State and Data
- Reads `files` and `title` from the active `AiConversation` in `localStorage`.

## 9. Mock Data
- Displays clearly labeled illustrative demo findings; real OCR/AI analysis is not connected.

## 10. Future Backend Integration Requirements
- Fetch real document extraction and analysis results from `backend/ai_service` (`POST /api/v1/document-analysis`).
