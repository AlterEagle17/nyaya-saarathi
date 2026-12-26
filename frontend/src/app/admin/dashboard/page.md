# Admin Dashboard

- **Route:** `/admin/dashboard`
- **Stitch Reference:** `frontend/stitch-reference/admin/AdminDashboard.html` (`node_3025882871923342934`)

## 1. Purpose & Target User
Provide **Platform Administrators** with a central operations overview for Bar Council advocate verifications, AI intake compliance, and immutable workflow audit events across Nyaya Saarathi.

## 2. Layout, Sidebar & Header Behavior
- Wrapped by `src/app/admin/layout.tsx` → `AdminLayout` (`PortalShell` + `AdminSidebar`).
- Fixed desktop sidebar (`AdminSidebar`) with active highlight on `Admin Dashboard`, responsive mobile drawer, sticky top header (`Admin Governance Console`), and demo notice banner.

## 3. Main Content Sections
1. **Platform Overview & Quick Actions Banner:**
   - `Live Governance Console (Demo)` pill (`#C8E6A0` lime).
   - Heading: *Nyaya Saarathi Operations Overview*.
   - Quick navigation buttons: `Review Verifications` (`/admin/verification-queue`), `AI Monitoring` (`/admin/ai-monitoring`), `Audit Log` (`/admin/audit-log`).
2. **Key Administrative Statistics (4-Card KPI Grid):**
   - Pending Advocate KYC (`/admin/verification-queue`)
   - Verified Advocates
   - AI Intake Compliance (`/admin/ai-monitoring`)
   - Audit Events (24h) (`/admin/audit-log`)
3. **Verification & AI Activity Overview (2-Column Grid):**
   - **Verification Overview:** Priority advocate applications awaiting credential review with `Open Queue` and per-applicant action links (`/admin/verification-queue`).
   - **AI Activity & User Overview:** 3-stat strip (`Active Users (24h)`, `AI Sessions`, `Flagged Checks`), recent guardrail check summary, and link to `/admin/ai-monitoring`.
4. **Recent Administrative Activity:** Chronological summary of recent governance events with link to `/admin/audit-log`.

## 4. Interactions & Navigation Destinations
- Quick-action buttons, KPI cards, and section links navigate to `/admin/verification-queue`, `/admin/ai-monitoring`, `/admin/audit-log`, and `/admin/users`.

## 5. Colors, Typography & Spacing
- Brand palette: Primary Ink `#17212B`, Ivory `#F6F5F0`, Cobalt `#315CFF`, Lime `#C8E6A0`, White `#FFFFFF`, slate secondary text, subtle `border-slate-200` borders, `tabular-nums` on counts.

## 6. Responsive Behavior
- 4-column KPI grid collapses `lg:grid-cols-4` → `sm:grid-cols-2` → `grid-cols-1`; 2-column overview grid stacks on mobile/tablet.

## 7. Data Requirements & States
- Demonstration metrics and queue previews clearly labeled as illustrative demo data (no live Supabase Admin API connected).
- Empty/loading fallback handled gracefully when demo lists are empty.

## 8. Existing Reusable Components
- `AdminLayout`, `AdminSidebar`, `PortalShell`, Lucide React icons.
