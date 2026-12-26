# Admin Users & Role Governance

- **Route:** `/admin/users`
- **Stitch Reference:** Redesigned Platform User Management interface (preserving shared `AdminLayout` and `AdminSidebar`)

## 1. Purpose & Target User
Enable **Platform Administrators** to view platform user statistics, search accounts, filter by role and status, inspect user profile & advocate verification details, export a CSV snapshot, and perform account-status governance actions (without granting Admin privileges via public management).

## 2. Layout, Sidebar & Header Behavior
- Wrapped by `src/app/admin/layout.tsx` → `AdminLayout` (`PortalShell` + `AdminSidebar`) with `Users` active and breadcrumb `Admin Governance Console / Users`.

## 3. Main Content Sections
1. **Page Header:** Title (`Platform Users & Role Governance`), subtitle, and primary `Export Users` action (downloads CSV of filtered demo users).
2. **User Statistics (4 Compact KPI Cards):**
   - `Total Users`
   - `Individual Accounts`
   - `Advocate Accounts`
   - `Active Accounts`
3. **Search & Filters Toolbar:**
   - Search by name, email, or user ID.
   - Role filter (`All Roles`, `Individual`, `Advocate`, `Admin`).
   - Status filter (`All Statuses`, `Active`, `Inactive`, `Verification Pending`, `Suspended`).
   - `Clear Filters` button.
4. **Users Table (Desktop/Tablet) & Stacked Cards (Mobile):**
   - Columns: `User` (avatar, full name, user ID), `Email`, `Role`, `Registration Date`, `Status`, `Last Active`, `Actions` (`View Details`, action menu).
5. **Pagination Bar:**
   - Rows per page (`5`, `10`, `20`), current page, Previous/Next controls, and total result count.
6. **Right-Side User Details Drawer:**
   - Displays profile info, User ID, Email, Role, Registration Date, Status, Last Active, and Bar Council verification details for advocates (with link to `/admin/verification-queue`).
7. **Account Status Actions & ConfirmDialog:**
   - `View Details`, `View Verification` (advocates), `Activate` / `Deactivate` / `Suspend` guarded by `ConfirmDialog` (demo state only; no Admin privilege escalation).

## 4. Data Requirements & States
- `ADMIN_DEMO_USERS` (`AdminDemoUser[]`) from `src/features/admin/mock-data.ts` (clearly labeled as illustrative sample data).
- Empty state shown when no users match active filters, with a quick reset action.

## 5. Existing Reusable Components
- `AdminLayout`, `AdminSidebar`, `PortalShell`, `ConfirmDialog` (`src/components/common/ConfirmDialog.tsx`), Lucide React icons.
