# Settings Specification (Page 21)

## 1. Page Purpose
Allow Individual Users to review security links, manage notification and display preferences, and access privacy and support options.

## 2. Route
- **Route:** `/individual/settings`
- **File:** `frontend/src/app/individual/settings/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 21 — Settings` (`node_4689386860817025415`, `21-settings.html`)

## 4. Main Sections
1. **A. Security & Password:** Links to `/forgot-password` and `/reset-password`, plus active session notice.
2. **B. Notification Preferences:** Toggle switches for in-app, email, request status, advocate response, and message alerts.
3. **C. Privacy & Data:** Profile visibility, consent notice, data export request, and account deletion confirmation dialog.
4. **D. Preferences:** Language, date format, and theme selectors.
5. **E. About & Support:** Links to `/about`, `/resources`, and `/contact`.

## 5. Components
- Shared: `ConfirmDialog` (`@/components/common/ConfirmDialog`), `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts`.

## 6. Interactions
- Toggle notification and display preferences with local persistence.
- Trigger demo notices for session revocation, data export, and account deletion confirmation without claiming server execution.

## 7. Navigation Destinations
- `/forgot-password`
- `/reset-password`
- `/about`
- `/resources`
- `/contact`

## 8. State and Data Requirements
- Persists demo preferences in `localStorage` (`ns_portal_settings_v1`).

## 9. Mock Data Limitations
- Security actions (session revocation, data export, account deletion) are demo-only notices; no backend or Auth mutations occur.

## 10. Future Backend Integration Requirements
- Persist user preferences in `backend/database_service` and connect security actions to Supabase Auth.
