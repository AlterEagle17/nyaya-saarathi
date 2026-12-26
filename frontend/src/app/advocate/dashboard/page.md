# Advocate Practice Dashboard

- **Route:** `/advocate/dashboard`
- **Stitch Reference:** Screen 01 — Advocate Dashboard (`node_6893886907286789054`, `01-advocate-dashboard.html`)

## Purpose & Target User
Provide authenticated advocates with a structured operational overview that strictly separates Stage 1 incoming conversation requests from formally accepted Stage 2 active case workspaces, while surfacing upcoming hearings and general AI legal research tools.

## Overall Layout & Section Arrangement
- Wrapped by `frontend/src/app/advocate/layout.tsx` → `AdvocateLayout` → `PortalShell` + `AdvocateSidebar` (fixed `bg-ink` sidebar on desktop with `WORKSPACE`, `PROFESSIONAL`, and `ACCOUNT` sections; mobile slide-over drawer; sticky top header with breadcrumb, `Frontend Demo UI` badge, notifications popover, and profile dropdown).
- Page body uses four stacked sections inside `space-y-6 text-ink`:
  1. **Advocate Practice Summary Banner**
  2. **KPI Metrics Row (4-column grid)**
  3. **Two-Column Split: Stage 1 Incoming Requests vs. Stage 2 Active Case Workspaces**
  4. **Upcoming Hearings & AI Research (3-column grid)**

## Sidebar Navigation & Active State
- Handled by shared `AdvocateSidebar` (`PortalNavList` `ink` variant) with `Dashboard` highlighted in Cobalt (`#315CFF`).

## Header Content & Actions
- Handled by shared `PortalShell` (`Advocate Portal / Dashboard` breadcrumb, `Frontend Demo UI` badge, notification dropdown, profile dropdown, and logout confirmation).

## Dashboard Cards & Statistics
1. **Stage 1: New Requests:** `4` (`Awaiting conversation decision`) → `/advocate/requests`
2. **Stage 1: Active Chats:** `3` (`Pending Stage 2 case decision`) → `/advocate/messages`
3. **Stage 2: Active Cases:** `7` (`Formal legal engagements`) → `/advocate/cases`
4. **Upcoming Hearings:** `2` (`Next: 28 Dec 2026 (TNRERA)`) → `/advocate/availability`

## Lists & Activity Sections
- **Stage 1: Incoming Requests:**
  - `NS-2026-0148` — *Defective Home Appliance & Warranty Refusal* (Priya Nair • Approved Doc v1.2 • 3 Evidence Files) → `Review Request` (`/advocate/requests/NS-2026-0148`)
  - `NS-2026-0145` — *Security Deposit Refund & Notice* (Vikram Mehta • Awaiting Stage 2 Decision) → `Open Chat` (`/advocate/messages/NS-2026-0145`)
- **Stage 2: Active Case Workspaces:**
  - `CASE-2026-0089` — *RERA Possession Delay Claim* (Rohan Kulkarni • Tamil Nadu RERA • Hearing: 28 Dec 2026) → `Open Workspace` (`/advocate/cases/CASE-2026-0089`)
  - `CASE-2026-0084` — *Wrongful Termination & Gratuity* (Kavita Rao • Labour Court, Chennai • Draft Notice Ready) → `Open Workspace` (`/advocate/cases/CASE-2026-0084`)
- **Upcoming Hearings & AI Research:**
  - `28 Dec 2026 • 11:30 AM` — *TNRERA Admission Hearing* (`CASE-2026-0089`) → `/advocate/cases/CASE-2026-0089`
  - `29 Dec 2026 • 04:00 PM` — *Client Video Consultation* (`NS-2026-0145`) → `/advocate/messages/NS-2026-0145`
  - *General AI Legal Workspace* — *Drafting & Statutory Research* → `/advocate/ai/workspace`

## Colors, Typography, Spacing & Styling
- Palette: Ink (`#17212B`), Ivory (`#F6F5F0`), Cobalt (`#315CFF`), Lime (`#C8E6A0`), White (`#FFFFFF`).
- Typography: `Manrope` (`font-display` / `font-headline`) for headings and KPI numbers; `Inter` for body and labels; `tabular-nums` on IDs, dates, and metric counts.
- Borders & Surfaces: Clean `bg-white` cards with `border-ink/15`, `bg-ivory` nested cards, `rounded-md` / `rounded-sm` corners, and subtle hover border transitions to Cobalt.

## Responsive Behavior
- KPI Metrics: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`.
- Stage 1 / Stage 2 Split: `grid-cols-1 lg:grid-cols-2`.
- Hearings & AI Research: `grid-cols-1 md:grid-cols-3`.
- Card rows stack vertically on mobile (`flex-col sm:flex-row`).

## Components Reused
- `AdvocateLayout` → `PortalShell` + `AdvocateSidebar` (via `advocate/layout.tsx`)
- `next/link` for all internal App Router navigation

## Required Route Links
- `/advocate/requests` & `/advocate/requests/NS-2026-0148`
- `/advocate/messages` & `/advocate/messages/NS-2026-0145`
- `/advocate/cases`, `/advocate/cases/CASE-2026-0089`, & `/advocate/cases/CASE-2026-0084`
- `/advocate/availability`
- `/advocate/ai/workspace`

## Implementation Decisions & Demo Data
- All metrics, verification badge (`Verification Approved (Demo)`), incoming requests, active cases, and upcoming hearings are clearly identified illustrative demo data until `backend/database_service` and Supabase Auth are connected.
- Implementation status: **Completed (Stitch UI + Demo Data)**.
