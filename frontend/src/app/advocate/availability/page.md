# Availability & Schedule

- **Stitch Screen:** 14 — Availability & Schedule (`node_11332162000036878721`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/14-availability-schedule.html`
- **Route:** `/advocate/availability`

## 1. Purpose
Allow advocates to configure their weekly consultation hours, accepting-new-requests toggle, and upcoming hearing calendar slots.

## 2. Main Responsibilities
- Toggle accepting new Stage 1 conversation requests.
- Configure weekly availability slots (Monday–Saturday) with start/end times and active toggles.
- Display upcoming case hearings pulled from `loadAdvocateCases()`.

## 3. UI Sections
1. Request Intake Status Banner.
2. Weekly Consultation Hours Grid.
3. Upcoming Case Hearings Summary.

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`Calendar`, `Clock`, `CheckCircle2`)

## 5. User Interactions
- Toggle day availability and edit consultation hours (persisted in `localStorage`).
- Save schedule preferences.

## 6. Data Required
- Local schedule state (`ns_adv_availability_v1`) and `loadAdvocateCases()` from `portal-store.ts`.

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`Availability & Schedule`).
- Outbound: `/advocate/cases/[caseId]` from upcoming hearings.

## 8. Dependencies on Other Advocate Portal Features
- Displays hearings from active cases in `portal-store.ts`.

## 9. Responsive Behavior
- Weekly schedule rows stack cleanly on mobile; hearing cards wrap metadata.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted demo schedule).
