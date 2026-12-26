# My Documents Specification (Page 09)

## 1. Page Purpose
Provide a view-only repository organizing approved Case Documents and uploaded supporting proofs by Case Folder.

## 2. Route
- **Route:** `/individual/documents`
- **File:** `frontend/src/app/individual/documents/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 09 — My Documents` (`node_17063961438263009776`, `09-my-documents.html`)

## 4. Main Sections
1. **Search, Filter & Sort Bar:** Search by case ID/title/filename, filter by category, sort by last updated or Case ID, plus `View-Only Repository` indicator.
2. **Case Folders Grid:** Cards for each case folder showing Case ID, title, approved document count, proof count, and last updated date.
3. **Recent Uploads:** List of recently uploaded proofs with direct links to the Proofs Viewer.

## 5. UI Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts` (`getMergedCaseFolders`).
- Icons: `lucide-react` (`Search`, `Folder`, `Eye`).

## 6. User Interactions
- Search, filter, and sort case folders.
- Open any Case Folder (`/individual/documents/[folderId]`).
- Open any recent proof in the Proofs Viewer (`/individual/documents/[folderId]/proof/[proofId]`).

## 7. Navigation Destinations
- `/individual/documents/[folderId]`
- `/individual/documents/[folderId]/proof/[proofId]`

## 8. State and Data Requirements
- Merges `DEFAULT_CASE_FOLDERS` with approved AI workflow conversations from `ai-workflow-store.ts`.

## 9. Mock Data Limitations
- Sample case folders and approved AI demo documents are stored locally; private Supabase Storage is not connected.

## 10. Future Backend Integration Requirements
- Query user's folders and document metadata from `backend/database_service` and generate signed download URLs from Supabase Storage.
