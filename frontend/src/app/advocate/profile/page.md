# My Public Profile

- **Stitch Screen:** 13 — My Public Profile (`node_7600439293907698336`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/13-my-public-profile.html`
- **Route:** `/advocate/profile`

## 1. Purpose
Allow advocates to manage the public profile information displayed to individuals on the Find an Advocate directory.

## 2. Main Responsibilities
- Display profile header with avatar initials/photo upload preview, verified badge status, and Enrolment Number link to `/advocate/verification`.
- Provide editable fields for Full Name, City, State, Experience, Courts Practiced, Languages, Practice Areas, Bio, and Consultation Note.
- Save changes to `localStorage` with clear demo-mode feedback.

## 3. UI Sections
1. Profile Summary Banner (Avatar, Name, Verification Badge, Photo Upload trigger).
2. Editable Public Profile Form (Practice details, Courts, Languages, Bio).

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`Camera`, `ShieldCheck`, `Save`, `CheckCircle2`)

## 5. User Interactions
- Preview local profile photo selection.
- Edit public profile fields and save to `localStorage`.

## 6. Data Required
- `AdvocatePublicProfile` (`DEFAULT_ADVOCATE_PROFILE`) and `loadVerificationState()` from `src/features/advocate/portal-store.ts`.

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`My Public Profile`), Header Profile dropdown, Verification page (`View Public Profile`).
- Outbound: `/advocate/verification`.

## 8. Dependencies on Other Advocate Portal Features
- Reflects verification status from `/advocate/verification`.

## 9. Responsive Behavior
- Form fields use 2-column grid on desktop/tablet and 1-column on mobile.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted profile edits).
