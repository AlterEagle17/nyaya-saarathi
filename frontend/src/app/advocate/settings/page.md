# Settings

- **Stitch Screen:** 16 — Settings (`node_4675305760568974912`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/16-settings.html`
- **Route:** `/advocate/settings`

## 1. Purpose
Manage advocate notification preferences, Stage 1 confirmation safeguards, registered email, and chambers address.

## 2. Main Responsibilities
- Toggle email/SMS alerts for new Stage 1 requests, Stage 1 confirmation safeguard, and 48-hour hearing reminders.
- Edit registered email and chambers address.
- Save preferences to `localStorage`.

## 3. UI Sections
1. Notification & Workflow Preferences card.
2. Security & Chambers card with Save button.

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`Settings`, `CheckCircle2`, `Save`)

## 5. User Interactions
- Toggle preference checkboxes and edit contact/chambers fields.
- Save settings with demo confirmation banner.

## 6. Data Required
- Local settings state (`ns_adv_settings_v1`).

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`Settings`), Header Profile dropdown.
- Outbound: None.

## 8. Dependencies on Other Advocate Portal Features
- Standalone account settings page.

## 9. Responsive Behavior
- 2-column form grid on tablet/desktop; 1-column on mobile.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted settings).
