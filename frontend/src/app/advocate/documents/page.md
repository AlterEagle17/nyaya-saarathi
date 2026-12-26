# My Documents

- **Stitch Screen:** 12 — My Documents (`node_13004403762973439669`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/12-my-documents.html`
- **Route:** `/advocate/documents`

## 1. Purpose
Provide a centralized repository of all client-approved Case Documents, uploaded evidence files, and advocate work-product drafts across active cases.

## 2. Main Responsibilities
- Filter documents by category (`All`, `Client Case Documents`, `Uploaded Evidence`, `Advocate Drafts`).
- Search documents by filename or Case ID.
- Route directly to Case Document Viewer, Evidence Viewer, or Case Workspace.

## 3. UI Sections
1. Header & Search Bar.
2. Category Filter Tabs.
3. Document Records List (`divide-y`) with category pills, Case ID, status, and viewer links.

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`Search`, `FileText`, `ArrowRight`)

## 5. User Interactions
- Filter by category and search in real time.
- Open linked Case Document Viewer, Evidence Viewer, or Case Workspace.

## 6. Data Required
- `DEFAULT_ADVOCATE_DOCUMENTS` (`AdvocateDocumentRecord[]`) from `src/features/advocate/portal-store.ts`.

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`My Documents`).
- Outbound: `/advocate/cases/[caseId]/documents/[documentId]`, `/advocate/cases/[caseId]/evidence/[evidenceId]`, `/advocate/cases/[caseId]`.

## 8. Dependencies on Other Advocate Portal Features
- Deep-links into Case Workspace and its viewers.

## 9. Responsive Behavior
- Category buttons wrap cleanly; document rows stack action links on mobile.

## 10. Implementation Status
Implemented Demo UI (static/demo document index linked to demo cases).
