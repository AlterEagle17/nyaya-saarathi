# Case Document Viewer

- **Stitch Screen:** 09 — Case Document Viewer (`node_16915490663695825221`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/09-case-document-viewer.html`
- **Route:** `/advocate/cases/[caseId]/documents/[documentId]`

## 1. Purpose
Display the client-approved Case Document with section outline navigation, statutory/clause highlights, zoom controls, and return navigation to the Case Workspace.

## 2. Main Responsibilities
- Show document metadata (version, lock date, client name, Case ID).
- Provide clickable section outline buttons in the left sidebar to jump/highlight sections.
- Render structured document sections and flagged statutory/clause callouts in the main viewer pane.
- Support zoom/text-scale controls (`90%`, `100%`, `115%`) and print/download preview trigger.

## 3. UI Sections
1. Top Navigation Bar (`Back to Case Workspace`, zoom controls, Print/Export button).
2. Left 4-Column Document Outline & Metadata Aside.
3. Right 8-Column Document Reading Pane.

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`ArrowLeft`, `FileText`, `Printer`, `ZoomIn`, `ZoomOut`, `AlertTriangle`)

## 5. User Interactions
- Click document outline items to focus/scroll to a section.
- Adjust viewer zoom level.
- Trigger browser print preview for the document.

## 6. Data Required
- `AdvocateCaseItem` and `AdvocateCaseDocument` from `src/features/advocate/portal-store.ts` (`loadAdvocateCases`).

## 7. Navigation Connections
- Inbound: `/advocate/cases/[caseId]`, `/advocate/requests/[requestId]`, `/advocate/documents`.
- Outbound: `/advocate/cases/[caseId]`.

## 8. Dependencies on Other Advocate Portal Features
- Reads case document records from `portal-store.ts`.

## 9. Responsive Behavior
- Desktop: 12-column split (4 cols outline + 8 cols viewer).
- Mobile/Tablet: Outline stacks above the document reading pane.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-backed case document viewer).
