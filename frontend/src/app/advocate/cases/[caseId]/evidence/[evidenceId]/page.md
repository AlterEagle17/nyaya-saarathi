# Evidence Viewer

- **Stitch Screen:** 10 — Evidence Viewer (`node_7977357087536338602`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/10-evidence-viewer.html`
- **Route:** `/advocate/cases/[caseId]/evidence/[evidenceId]`

## 1. Purpose
Allow advocates to inspect uploaded case exhibits, view OCR/extracted clause notes, switch between exhibits in the same case, and mark an exhibit as `Verified` or `Flagged`.

## 2. Main Responsibilities
- List all evidence exhibits for the case in the left panel for quick switching.
- Allow updating the selected exhibit's review status (`Verified`, `Pending Review`, `Flagged`) persisted in `localStorage`.
- Display exhibit preview card with OCR excerpt and highlighted clause note (clearly labeled as demo OCR excerpt).

## 3. UI Sections
1. Top Back Navigation (`Back to Case Workspace`).
2. Left 4-Column Exhibit Selector & Verification Controls.
3. Right 8-Column Visual Exhibit Inspector.

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`ArrowLeft`, `Paperclip`, `CheckCircle2`, `Flag`, `FileText`)

## 5. User Interactions
- Switch between exhibits in the case.
- Mark exhibit as `Verified` or `Flagged` (updates `portal-store.ts`).

## 6. Data Required
- `AdvocateCaseItem` and `AdvocateEvidenceItem` from `src/features/advocate/portal-store.ts` (`loadAdvocateCases`, `saveAdvocateCases`).

## 7. Navigation Connections
- Inbound: `/advocate/cases/[caseId]`.
- Outbound: `/advocate/cases/[caseId]`, sibling evidence items `/advocate/cases/[caseId]/evidence/[evidenceId]`.

## 8. Dependencies on Other Advocate Portal Features
- Updates evidence review statuses shown in `/advocate/cases` and `/advocate/cases/[caseId]`.

## 9. Responsive Behavior
- Desktop: 12-column split (4 cols exhibit list + controls, 8 cols inspector).
- Mobile/Tablet: Stacks inspector below exhibit list.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted exhibit review status; demo OCR excerpts).
