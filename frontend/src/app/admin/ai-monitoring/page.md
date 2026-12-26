# Admin AI Monitoring

- **Route:** `/admin/ai-monitoring`
- **Stitch Reference:** `frontend/stitch-reference/admin/AIMonitoring.html` (`node_4443388092323713997`)

## 1. Purpose & Target User
Enable **Platform Administrators** to monitor automated AI intake, proof analysis, and advocate AI outputs for disclaimer enforcement, fact attribution accuracy (`Confirmed` / `Inferred` / `Unverified`), processing latency, and guardrail compliance.

## 2. Layout, Sidebar & Header Behavior
- Wrapped by `AdminLayout` (`PortalShell` + `AdminSidebar`) with active highlight on `AI Monitoring`.

## 3. Main Content Sections
1. **Monitoring Statistics (4-Card KPI Grid):**
   - `Disclaimer Enforcement` (`100%` — no outcome claims emitted)
   - `Fact Attribution Rate` (`98.7%` — Confirmed / Inferred / Unverified)
   - `Pending Guardrail Reviews`
   - `Blocked / Critical Alerts` & avg latency
2. **Search & Filter Controls:**
   - Search input (`Search session ID, matter type, or guardrail note...`).
   - Status filter pills (`All Checks`, `Passed`, `Pending`, `Failed / Critical`).
3. **AI Request & Guardrail History Table:**
   - Columns: `Session ID`, `Workflow Stage`, `Guardrail Check`, `Processing`, `Status`, `Action` (`Inspect`).
4. **Guardrail Inspection Panel:**
   - Displays full session guardrail details and allows marking a `Pending` review as `Passed` in demo state.

## 4. Interactions & Navigation Destinations
- Filter checks by status (`Passed`, `Pending`, `Failed`) and search by session ID or note.
- Click `Inspect` to view guardrail details and sign off pending demo reviews.
- Empty state when no checks match the filter.

## 5. Colors, Typography & Spacing
- Brand palette (`#17212B`, `#F6F5F0`, `#315CFF`, `#C8E6A0`, `#FFFFFF`) with semantic lime/amber/red status pills.

## 6. Responsive Behavior
- 4-column KPI grid collapses `lg:grid-cols-4` → `sm:grid-cols-2` → `grid-cols-1`; table uses `overflow-x-auto`.

## 7. Data Requirements & States
- Illustrative demo AI telemetry records clearly labeled as demo monitoring data (no live AI backend telemetry connected).

## 8. Existing Reusable Components
- `AdminLayout`, Lucide React icons.
