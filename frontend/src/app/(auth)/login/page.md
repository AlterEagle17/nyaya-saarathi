# Login Page Specification — Nyaya Saarathi (Split Concept)

- **Purpose:** Authenticate returning individuals, advocates, and admins into Nyaya Saarathi.
- **Google Stitch Design Reference:** `screens/login-redesign/LoginRedesign.html` (`node_13916209383490433619`).
- **Route:** `/login` (`src/app/(auth)/login/page.tsx`).
- **Viewport & No-Page-Scroll Requirement:**
  - Designed to fit cleanly within desktop (`1440×900`) and laptop (`1024×768`) viewports without vertical or horizontal page scrolling (`scrollHeight <= innerHeight`), using compact spacing (`h-10`/`h-11` inputs, balanced vertical gaps) without clipping content.
  - Stacks cleanly on tablet (`768px`) and mobile (`375px`) with full readability.
- **Layout Structure & Section Arrangement:**
  - Centered 12-column asymmetric split (`max-w-7xl`, `grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12`).
  - **Left Column (`lg:col-span-6`):** `"Account Sign In"` lime pill, H1 `"Welcome back."`, subtitle, inline status banner (when demo-submitted, preserving portal preview links), login form (`Email Address`, `Password` with visibility toggle, `Remember Me`, `Forgot Password?` → `/forgot-password`, `"Sign In"` cobalt submit button), and bottom `"Create an account"` → `/register` link.
  - **Right Column (`lg:col-span-6`):** Structured Editorial Context & Trust Panel (`border border-ink/15 rounded-sm overflow-hidden`) with upper Midnight Ink block (`"Protected Workspace"` lime badge, H2 `"Structured legal assistance for citizens and advocates across India."`) and lower 2-column Ivory audience index (`01 / Individuals` and `02 / Advocates`), plus trust footer strip.
- **Color Usage & Typography:** `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
- **Validation & Interactions:** Validates email format and non-empty password, displays field-level cobalt errors, toggles password visibility (`aria-pressed`), and shows the frontend demo notice with portal preview links (`/individual/dashboard`, `/advocate/dashboard`, `/admin/dashboard`) without creating a fake session.
