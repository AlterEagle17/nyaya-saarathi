# Admin Verification Queue

- **Route:** `/admin/verification-queue`
- **Stitch Reference:** `frontend/stitch-reference/admin/VerificationQueue.html` (`node_7284026554903128447`)

## 1. Purpose & Target User
Enable **Platform Administrators** to inspect Bar Council enrolment certificates, COP/AIBE eligibility proof, and supporting documents, then approve, request correction, or reject advocate verification applications.

## 2. Layout, Sidebar & Header Behavior
- Wrapped by `AdminLayout` (`PortalShell` + `AdminSidebar`) with active highlight on `Verification Queue`.

## 3. Main Content Sections
1. **Summary KPI Strip (4 Cards):**
   - `Under Review` count
   - `Approved Advocates` count
   - `Rejected / Resubmit` count
   - `Access Policy` card (*Only Approved advocates appear in client search*)
2. **Search & Filter Bar:**
   - Search input (`Search advocate name, enrolment no., or state...`).
   - Status filter pills (`All Applications`, `Pending / Review`, `Approved`, `Rejected`).
3. **Pending & Submitted Verifications Queue List:**
   - Applicant cards displaying name, email, Bar Council, enrolment number, practice area, location, submitted date, status badge, and uploaded document pills.
   - Review actions: `Approve` (with `ConfirmDialog`) and `Reject / Resubmit` (with `ConfirmDialog` and optional reason).
4. **Recent Verification Decisions Log:**
   - Records decisions taken during the session with clear demo-mode indicator (not persisted to Supabase).

## 4. Interactions & Navigation Destinations
- Real-time search and status filtering.
- `Approve` and `Reject` confirmation dialogs (`ConfirmDialog`) updating local demo state and appending to the session decisions log.
- Empty state shown when no applications match the current search/filter.

## 5. Colors, Typography & Spacing
- Brand palette (`#17212B`, `#F6F5F0`, `#315CFF`, `#C8E6A0`, `#FFFFFF`) with semantic amber/red status pills.

## 6. Responsive Behavior
- 4-column KPI grid stacks `2-col` on mobile/tablet; search and filter pills wrap cleanly; action buttons stack on small screens.

## 7. Data Requirements & States
- `INITIAL_VERIFICATION_QUEUE` (`VerificationQueueItem[]`) from `src/features/admin/mock-data.ts`.
- Clearly indicates frontend demo state (no backend persistence).

## 8. Existing Reusable Components
- `AdminLayout`, `ConfirmDialog` (`src/components/common/ConfirmDialog.tsx`), Lucide React icons.
