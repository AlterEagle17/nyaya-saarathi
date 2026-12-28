# Unified Animated Login Specification — Nyaya Saarathi

- **Route:** `/get-started/login` (`frontend/src/app/(auth)/get-started/login/page.tsx`)
- **Stitch Design Reference:** `frontend/stitch-reference/login/UnifiedLogin.html` (`node_9941304860723652699`)
- **Design System Source of Truth:** Existing Registration module (`(auth)/register`, `(auth)/register/individual`, `(auth)/register/advocate`)

## 1. Purpose
Provide one unified `/get-started/login` route for **Individual** (default) and **Advocate** users with a 60/40 horizontal positional role-switch animation, visually consistent with the Registration design system and fitting cleanly within a fixed `100dvh` desktop viewport without scrolling or a footer.

## 2. Locked Outer Container & 60/40 Split
- Outer container: `max-w-6xl mx-auto`, `border border-ink/15 rounded-sm overflow-hidden` on `bg-white`.
- Fixed desktop stage height (`lg:h-[580px] xl:h-[620px]`) so the entire login stage fits inside `100dvh` below the `64px` navbar on both `1024×768` and `1440×900` viewports with zero vertical or horizontal scrollbars.
- **State A — Individual Login (Default):** Left `60%` Individual Login Form (white surface) + Right `40%` Advocate Intro & Switch Panel (`bg-ink` Primary Ink).
- **State B — Advocate Login:** Left `40%` Individual Intro & Switch Panel (`bg-ink` Primary Ink) + Right `60%` Advocate Login Form (white surface).

## 3. Physical Role-Switch Animation
- **Individual → Advocate:** Clicking **Switch to Advocate** physically translates the `40%` panel horizontally from Right to Left (`translateX(-150%)`) while the `60%` form panel translates from Left to Right (`translateX(66.6667%)`) over `640ms cubic-bezier(0.22, 1, 0.36, 1)`.
- **Advocate → Individual:** Clicking **Switch to Individual** reverses the positional travel back to the default layout.
- Form header and role-specific identifier fields cross-fade smoothly (`260ms`) while preserving password and checkbox state, and respecting `@media (prefers-reduced-motion: reduce)`.

## 4. Shared Registration Design System
- **Typography:** `font-display` bold headings (`tracking-[-0.025em] text-ink`), `Inter` body, uppercase tracking labels (`text-xs font-semibold uppercase tracking-wide text-ink/80`).
- **Inputs:** `h-12`, `rounded-sm`, `bg-ivory`, `border border-ink/25`, `focus:border-cobalt focus:ring-1 focus:ring-cobalt`.
- **Primary Button:** Full-width `h-12`, `rounded-sm`, `bg-cobalt text-ivory hover:bg-ink`.
- **Accents:** Restraint with `bg-lime text-ink` badge (`rounded-sm`) matching Registration; no Lime Green in headings or body text.

## 5. Role-Specific Fields & Authentication
- **Individual:** `Email or Phone Number`, `Password` (visibility toggle), `Remember Me`, `Forgot Password?` (`/forgot-password`), `Sign In`, `Create Individual Account` (`/get-started/register/individual`).
- **Advocate:** `Registered Email or Enrolment ID`, `Password` (visibility toggle), `Remember Me`, `Forgot Password?` (`/forgot-password`), `Sign In`, `Register as an Advocate` (`/get-started/register/advocate`).
- Preserves existing validation, Frontend Demo Notice banner (`/individual/dashboard`, `/advocate/dashboard` with `startAdvocateDemoSession()`, `/admin/dashboard`), and does not fabricate live Supabase Auth.

## 6. Navbar, Footer & Responsive Behavior
- Shared `(auth)/layout.tsx` uses the light Ivory navbar (`bg-ivory border-b border-ink/15`) with `Scale` icon in `bg-ink`, `Back to Home` link, and **no footer** across all `(auth)` routes.
- Mobile/Tablet (`< lg`): Stacks vertically with a 2-tab role switcher (`Individual` / `Advocate`) and vertical layout without horizontal overflow.
