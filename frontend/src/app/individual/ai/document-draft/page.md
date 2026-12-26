# AI Case Document Draft Specification (Page 07)

## 1. Page Purpose
Allow Individual Users to inspect and edit the structured Case Document Draft generated from their consultation statements and supporting proof references before final approval.

## 2. Route
- **Route:** `/individual/ai/document-draft` (supports `?conv=<conversation-id>`)
- **File:** `frontend/src/app/individual/ai/document-draft/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 07 — AI Case Document Draft` (`node_16038664860701626944`, `07-case-document-draft.html`)

## 4. Main Sections
1. **4-Stage Workflow Stepper:** `AiWorkflowStepper` with Step 4 (`Draft Case Document`) active.
2. **Incomplete Consultation Guard:** Shown if the selected conversation has no user statements yet.
3. **Top Action Bar:** `Draft v1` badge, statement/proof count, `Back to Consultation`, `Save Draft`, and `Proceed to Final Approval`.
4. **Document Editor & Preview (2-Column Grid):**
   - Left (`lg:col-span-2`): Editable `Case Title`, `Parties Involved`, `Background & Facts Provided`, `Chronology & Follow-up Details`, and `Requested Resolution / Relief`.
   - Right Sidebar: `Case Summary` advisory notice and `Supporting Evidence References`.

## 5. UI Components
- Shared: `AiWorkflowStepper`, `IndividualLayout` → `PortalShell` + `IndividualSidebar`.
- Icons: `lucide-react` (`Info`).

## 6. User Interactions
- Edit any draft section in React state.
- Save draft edits to `localStorage` (`Saved ✓` feedback).
- Proceed to Final Case Document Approval (`?conv=<id>`).

## 7. Navigation Destinations
- `/individual/ai/consultation?conv=<id>`
- `/individual/ai/final-approval?conv=<id>`

## 8. Required State and Data
- Reads and updates `draft`, `title`, and `stage` on the active `AiConversation` in `localStorage`.

## 9. Mock Data
- Draft fields are initialized from the active demo conversation (`buildDraftFromConversation`) and stored locally.

## 10. Future Backend Integration Requirements
- Generate structured drafts via `backend/ai_service` and persist draft versions in Supabase PostgreSQL.
