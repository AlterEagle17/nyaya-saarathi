# Advocate Practice Dashboard

- **Route:** `/advocate/dashboard`

## Purpose & Target User
Provide authenticated advocates with a refined, single-viewport operational overview that separates Stage 1 incoming conversation requests from formally accepted Stage 2 active cases.

## Overall Layout & Section Arrangement
- Wrapped by `frontend/src/app/advocate/layout.tsx` → `AdvocateLayout` → `PortalShell` (`showBreadcrumb={false}`) + `AdvocateSidebar`.
- Page body uses three structured sections inside `space-y-5 text-ink` with a cohesive organic curved shape system:
  1. **Asymmetric Ink Hero & Curved Stage 1 Spotlight (`12-column grid`):**
     - **Primary Ink Hero (`8 cols`):** `#17212B` surface (`rounded-tl-[28px] rounded-tr-[14px] rounded-br-[44px] rounded-bl-[14px]`) with subtle curved Lime/Cobalt SVG arcs, `Verification Approved` capsule pill, `Welcome back, Adv. Meera Deshmukh`, and concise Stage 1/Stage 2 protocol summary.
     - **Incoming Requests Spotlight (`4 cols`):** Complementary asymmetric white surface (`rounded-tl-[14px] rounded-tr-[36px] rounded-br-[14px] rounded-bl-[28px]`) showing a capsule `Stage 1 • Triage` badge, dynamic pending request count from `loadAdvocateRequests()`, short description, and pill-shaped `Review Requests →` button (`/advocate/requests`).
  2. **Capsule-Segmented Practice Metrics Strip:** Connected `rounded-full` (desktop) 4-segment bar (`New Requests`, `Active Chats`, `Active Cases`, `Upcoming Hearings`) with circular icon badges and primary Cobalt emphasis on `New Requests`.
  3. **Balanced Two-Column Work Overview:** Mirrored asymmetric containers (`Incoming Requests` at Stage 1 on the left, `Active Cases` at Stage 2 on the right) with capsule status pills, clean list rows, `View All` links, and full-pill action buttons.

## Header Content & Actions
- Handled by shared `PortalShell` (`Advocate Portal` identity, `Frontend Demo UI` badge, notification dropdown, profile dropdown, and logout confirmation; no breadcrumb trail).
