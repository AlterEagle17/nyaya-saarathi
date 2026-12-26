# Case Folder Details Specification (Page 10)

## 1. Page Purpose
Display a specific Case Folder containing its two organized sections: Final Approved Case Documents and Original Uploaded Proofs.

## 2. Route
- **Route:** `/individual/documents/[folderId]`
- **File:** `frontend/src/app/individual/documents/[folderId]/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 10 — Case Folder Details` (`node_17190676146741495304`, `10-case-folder.html`)

## 4. Main Sections
1. **Back Navigation & Case Header:** Case ID, category, title, and `View-Only` indicator.
2. **Folder 1: Case Documents:** Displays approved case document(s) with `Download` (demo notice) and `Open Document` links.
3. **Folder 2: Proofs:** Displays original uploaded proofs with status badges and links to the Proofs Viewer.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts` (`getMergedCaseFolders`).
- Icons: `lucide-react` (`ArrowLeft`, `ArrowRight`, `Download`, `Eye`, `FileText`, `FolderArchive`).

## 6. Interactions
- Navigate back to `/individual/documents`.
- Open a Case Document in `/individual/documents/[folderId]/document/[docId]`.
- Open Proofs in `/individual/documents/[folderId]/proof/[proofId]`.

## 7. Navigation Destinations
- `/individual/documents`
- `/individual/documents/[folderId]/document/[docId]`
- `/individual/documents/[folderId]/proof/[proofId]`

## 8. State and Data Requirements
- Resolves `folderId` from route params against `getMergedCaseFolders()`.

## 9. Mock Data Limitations
- File downloads display a demo notice instead of streaming binary files from Supabase Storage.

## 10. Future Backend Integration Requirements
- Fetch folder contents and signed download URLs from `backend/database_service` and Supabase Storage.
