# Admin Login (`/admin`)

- **Route:** `/admin`
- **Access:** Private, invite-only administrative entry (no public sign-up or registration).

## 1. Purpose
Provide the dedicated, split-screen administrative login interface for Nyaya Saarathi platform administrators and enforce server-verified Admin role access across all `/admin/*` routes.

## 2. UI Layout & Design
- **Common Top Navigation Bar (`AuthNavbar`):** Reuses the shared `AuthNavbar` component (Nyaya Saarathi logo, brand name, and `Legal Assistance Platform` subtitle) with the right-side link hidden on `/admin`.
- **Split-Screen Container (`55% / 45%` on desktop):**
  - **Left Panel (`#FFFFFF`):** `ADMIN PORTAL` lime badge (`#C8E6A0`), **Welcome Back, Administrator.** heading, subtitle, Registered Email Address input, Password input with visibility toggle, Remember Me checkbox, Sign In button (`#315CFF`) with loading state, validation/error feedback, and `"Authorized administrators only."` footer.
  - **Right Panel (`#17212B`):** Cobalt Justice/Scales badge (`#315CFF`), `PLATFORM ADMINISTRATION` label, **Manage the Platform with Confidence.** heading, supporting copy, 4 responsibility items (*User Management*, *Professional Verification*, *Audit & Platform Monitoring*, *AI Monitoring*), and `"Restricted access • Authorized administrators only"` footer.

## 3. Authentication & Authorization Flow
1. Unauthenticated visitors to `/admin` see `AdminLoginForm` without any pre-loaded configuration warning banners.
2. Submitting the form validates email & password format. When Supabase Auth is not yet connected, clicking **Sign In** displays a dismissible **Frontend Demo Notice** with an **Open Demo Admin Portal →** button (`/admin/dashboard`) without claiming authentication; when connected, it posts to `POST /api/admin/login` and verifies `user.app_metadata.role === "admin"` server-side.
3. Non-admin roles (`individual`, `advocate`) are rejected and signed out from the Admin route; verified Admins are redirected to `/admin/dashboard`.
4. All protected Admin routes (`/admin/dashboard`, `/admin/users`, `/admin/verification-queue`, `/admin/audit-log`, `/admin/ai-monitoring`) share `src/app/admin/layout.tsx` → `AdminLayout` (dark `#17212B` `AdminSidebar` + top navbar, bypassed only on `/admin`), with Supabase session checks in `src/middleware.ts`.
5. Logout calls `POST /api/admin/logout` (`supabase.auth.signOut()`) and redirects to `/admin`.
