# Proofs Viewer Specification (Page 12)

## 1. Page Purpose
Display original uploaded supporting proofs for a Case Folder along with their preliminary AI analysis summaries and file metadata.

## 2. Route
- **Route:** `/individual/documents/[folderId]/proof/[proofId]`
- **File:** `frontend/src/app/individual/documents/[folderId]/proof/[proofId]/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 12 — Proofs Viewer` (`node_11616360289674742873`, `12-proofs-viewer.html`)

## 4. Main Sections
1. **Back Navigation & Notice Bar:** Returns to `/individual/documents/[folderId]` and displays `"View-Only Proofs"` badge.
2. **Proof Cards Grid:** Displays preview placeholder (image or PDF icon), filename, category, upload date, status badge, AI analysis summary, format/size metadata, and `"Download Original"` demo action.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts`.
- Icons: `lucide-react` (`ArrowLeft`, `Eye`, `FileText`, `Image`).

## 6. Interactions
- Return to parent Case Folder.
- Trigger demo download notice for original proof files.

## 7. Navigation Destinations
- `/individual/documents/[folderId]`

## 8. State and Data Requirements
- Resolves `folderId` and prioritizes `proofId` from route params against `getMergedCaseFolders()`.

## 9. Mock Data Limitations
- Previews and downloads are frontend demo placeholders; binary files are not stored in Supabase Storage.

## 10. Future Backend Integration Requirements
- Render signed image/PDF previews and downloads from private Supabase Storage.
