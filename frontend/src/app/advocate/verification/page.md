# Professional Verification

- **Stitch Screen:** 02 — Professional Verification (`node_8941611202619057662`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/02-professional-verification.html`
- **Route:** `/advocate/verification`

## 1. Purpose
Allow advocates to submit, review, and update their professional Bar Council credentials and identity documents for administrative verification on Nyaya Saarathi.

## 2. Main Responsibilities
- Display current verification status banner with interactive status preview switcher (`Verified`, `Under Review`, `Action Required`, `Not Submitted`, `Rejected`) for demo inspection.
- Show 4-card verification summary metrics (Documents Submitted, Documents Verified, Awaiting Review, Requiring Correction).
- Manage Required Documents (Document 1: Professional Photograph, Document 2: State Bar Council Enrolment Certificate) with metadata fields (`Enrolment Number`, `State Bar Council`, `Date of Enrolment`), file upload/replace/remove, and admin correction note display.
- Manage Practice Eligibility (Document 3: Certificate of Practice / COP with COP Number, Issuing Authority, Validity Details, plus alternative AIBE / provisional enrolment proof toggle).
- Manage Supporting / Optional Credentials (Document 4: Government Photo ID, Document 5: Practice / Bar Association Confirmation) and Submit for Verification action.

## 3. UI Sections
1. Page Header & Verification Status Banner (with Status View preview pills and link to `/advocate/profile`).
2. 4-Column Verification Status Summary cards.
3. Section 1: Required Documents (Photograph + Enrolment Certificate).
4. Section 2: Practice Eligibility (COP + AIBE / Provisional alternative toggle).
5. Section 3: Optional / Supporting Credentials & Verification Declaration / Submit bar.

## 4. Components Required
- `AdvocateLayout` (shared via `src/app/advocate/layout.tsx`)
- `StatusBadge` (`src/components/common/StatusBadge.tsx`)
- `ConfirmDialog` (`src/components/common/ConfirmDialog.tsx`) for document removal confirmation
- Lucide React icons (`ShieldCheck`, `Upload`, `FileText`, `AlertCircle`, `CheckCircle2`, `Clock`, `XCircle`, `Trash2`, `User`)

## 5. User Interactions
- Switch demo status view (`verified`, `under_review`, `action_required`, `not_submitted`, `rejected`) to inspect status banners and admin feedback notes.
- Edit enrolment and COP metadata fields (persisted in `localStorage` via `portal-store.ts`).
- Upload/replace or remove document files (simulated client-side file selection updating filename, size, and timestamp in `localStorage`).
- Toggle AIBE / provisional enrolment proof alternative when COP is not yet available.
- Submit verification package (updates demo state to `under_review` with clear demo notice; no real Bar Council or admin verification is claimed).

## 6. Data Required
- `VerificationState` from `src/features/advocate/portal-store.ts` (`loadVerificationState`, `saveVerificationState`).

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`Professional Verification`), Dashboard verification alert link.
- Outbound: `View Public Profile` -> `/advocate/profile`.

## 8. Dependencies on Other Advocate Portal Features
- Links to `/advocate/profile` where verified badge and enrolment details appear.

## 9. Responsive Behavior
- Desktop: 4-column summary grid, 3-column metadata input grids, horizontal document upload bars.
- Tablet/Mobile: Summary cards stack 2-column / 1-column; upload actions wrap cleanly without horizontal overflow.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted demo state; no live admin backend or Bar Council API connected).
