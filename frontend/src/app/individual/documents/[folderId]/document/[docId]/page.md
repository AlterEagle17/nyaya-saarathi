# Case Document Viewer Specification (Page 11)

## 1. Page Purpose
Provide a clean, read-only document viewer for inspecting a finalized/approved Case Document along with print and download controls.

## 2. Route
- **Route:** `/individual/documents/[folderId]/document/[docId]`
- **File:** `frontend/src/app/individual/documents/[folderId]/document/[docId]/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 11 — Case Document Viewer` (`node_4154891964738497424`, `11-case-document-viewer.html`)

## 4. Main Sections
1. **Back Navigation:** Returns to `/individual/documents/[folderId]`.
2. **Document Toolbar:** Approval badge, Case ID, created/updated dates, `Print` (`window.print()`), and `Download` (demo notice).
3. **Structured Document Reading View:** Header metadata and 5 structured sections (Parties, Background & Facts, Chronology, Supporting Proofs Referenced, Relief Requested).

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts`.
- Icons: `lucide-react` (`ArrowLeft`, `Printer`, `Download`).

## 6. Interactions
- Print document via browser print dialog.
- Trigger demo download notice.
- Return to parent Case Folder.

## 7. Navigation Destinations
- `/individual/documents/[folderId]`

## 8. State and Data Requirements
- Resolves `folderId` and `docId` from route params against `getMergedCaseFolders()`.

## 9. Mock Data Limitations
- Download action displays a frontend demo notice; PDF generation/streaming is not connected.

## 10. Future Backend Integration Requirements
- Stream generated PDF from Supabase Storage with signed URLs.
