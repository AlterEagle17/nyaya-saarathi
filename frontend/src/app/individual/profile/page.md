# My Profile Specification (Page 20)

## 1. Page Purpose
Allow Individual Users to view and edit their personal and address information in a clean two-column profile layout.

## 2. Route
- **Route:** `/individual/profile`
- **File:** `frontend/src/app/individual/profile/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 20 — My Profile` (`node_4552946962081401594`, `20-my-profile.html`)

## 4. Main Sections
1. **Profile Photo & Account Information:** Avatar initials, photo selection (demo notice), Account ID, Account Type, Registration date, and link to Settings.
2. **Personal Information Form:** Editable fields (`Full Name`, `Email Address`, `Mobile Number`, `Date of Birth`, `Gender`, `PIN Code`, `Address`, `City`, `State`) with `Edit Profile`, `Cancel`, and `Save Changes`.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts` (`DEFAULT_INDIVIDUAL_PROFILE`).

## 6. Interactions
- Toggle edit mode, validate required fields, save changes locally, or cancel edits.

## 7. Navigation Destinations
- `/individual/settings`

## 8. State and Data Requirements
- Persists demo profile edits in `localStorage` (`ns_portal_profile_v1`).

## 9. Mock Data Limitations
- Profile edits are stored locally only; Supabase Auth email/mobile verification and database persistence are not connected.

## 10. Future Backend Integration Requirements
- Load and update profile fields via `backend/database_service` (`GET/PATCH /api/v1/users/me`) and Supabase Auth.
