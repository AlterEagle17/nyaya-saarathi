# Final Case Document Approval Specification (Page 08)

## 1. Page Purpose
Present the complete Case Document for explicit user review and approval before navigating to My Documents or Find an Advocate.

## 2. Route
- **Route:** `/individual/ai/final-approval` (supports `?conv=<conversation-id>`)
- **File:** `frontend/src/app/individual/ai/final-approval/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 08 — Final Case Document Approval` (`node_1591334795581798187`, `08-final-approval.html`)

## 4. Main Sections
1. **Review Warning Banner:** Lime-tinted banner reminding the user to verify facts carefully before approval.
2. **Full Document Preview:** Displays Conversation ID, matter category, title, approval status badge, `Parties Involved`, `Background & Facts`, `Chronology & Follow-up Details`, `Supporting Proofs Referenced`, and `Requested Resolution`.
3. **Approval Confirmation Box:** Explicit confirmation checkbox, inline validation feedback, `Back & Request Corrections`, `Approve and Confirm` (with `ConfirmDialog`), and post-approval navigation to `/individual/documents` and `/individual/find-advocate`.

## 5. UI Components
- Shared: `ConfirmDialog` (`@/components/common/ConfirmDialog`), `IndividualLayout` → `PortalShell` + `IndividualSidebar`.
- Icons: `lucide-react` (`CheckSquare`, `FolderOpen`, `UserSearch`).

## 6. User Interactions
- Check the explicit confirmation box and click `Approve and Confirm` to open the confirmation modal.
- Confirm approval to lock the demo status and reveal `Go to My Documents` and `Find an Advocate` actions.
- Return to `document-draft` to make corrections.

## 7. Navigation Destinations
- `/individual/ai/document-draft?conv=<id>`
- `/individual/documents` (available after explicit approval)
- `/individual/find-advocate` (available after explicit approval)

## 8. Required State and Data
- Reads and updates `approved`, `stage`, and `draft` on the active `AiConversation` in `localStorage`.

## 9. Mock Data
- Displays a clearly labeled frontend demo notice upon approval; does not falsely claim backend persistence.

## 10. Future Backend Integration Requirements
- Persist approved case document version via `backend/database_service` and store generated artifacts in private Supabase Storage.
