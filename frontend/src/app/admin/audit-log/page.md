# Admin Audit Log

- **Route:** `/admin/audit-log`
- **Stitch Reference:** `frontend/stitch-reference/admin/AuditLog.html` (`node_17336872945206124514`)

## 1. Purpose & Target User
Provide **Platform Administrators** with a chronological, read-only governance trail of document approvals, Stage 1/Stage 2 workflow transitions, and advocate verification actions.

## 2. Layout, Sidebar & Header Behavior
- Wrapped by `AdminLayout` (`PortalShell` + `AdminSidebar`) with active highlight on `Audit Log`.

## 3. Main Content Sections
1. **Search & Filter Controls:**
   - Search input (`Search actor, event description, or matter ID...`).
   - Category filter pills (`All Events`, `Document Consent`, `Stage Transitions`, `Verifications`).
2. **Audit Event History Table:**
   - Columns: `Timestamp`, `Actor`, `Action Details`, `Related Entity`, `Status`, `Inspect` (`Details` button).
3. **Event Inspection Panel:**
   - Expandable detail panel displaying full event metadata when `Details` is clicked, with a `Close` action.

## 4. Interactions & Navigation Destinations
- Filter events by category (`Consent`, `Stage`, `Verification`) and search query.
- Click `Details` on any row to inspect event metadata in the inspection panel.
- Empty state when no events match the filter.

## 5. Colors, Typography & Spacing
- Brand palette (`#17212B`, `#F6F5F0`, `#315CFF`, `#C8E6A0`, `#FFFFFF`), `tabular-nums` timestamps and entity IDs.

## 6. Responsive Behavior
- Search and filter pills stack vertically on mobile; table uses `overflow-x-auto` to prevent page-level horizontal overflow.

## 7. Data Requirements & States
- Illustrative demo audit events (derived from `ADMIN_AUDIT_EVENTS` + Stitch reference examples), clearly labeled as demo records rather than live security logs.

## 8. Existing Reusable Components
- `AdminLayout`, Lucide React icons.
