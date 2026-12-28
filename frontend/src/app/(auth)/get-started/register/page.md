# Select Account Type Page Specification — Nyaya Saarathi (Split Concept)

- **Purpose:** Allow new users to choose between an Individual account and a Legal Professional (Advocate) account.
- **Google Stitch Design Reference:** `screens/register-redesign/SelectAccountTypeRedesign.html` (`node_1928892461082773506`).
- **Route:** `/get-started/register` (`src/app/(auth)/get-started/register/page.tsx`).
- **Viewport & No-Page-Scroll Requirement:**
  - Fits cleanly within desktop (`1440×900`) and laptop (`1024×768`) viewports without vertical or horizontal page scrolling (`scrollHeight <= innerHeight`), using compact card padding and vertical spacing without clipping content.
  - Stacks into a single column on mobile (`375px`).
- **Layout Structure & Section Arrangement:**
  - Centered `max-w-5xl` editorial role-selection canvas.
  - Header block: Lime badge `"Choose Your Role"`, H1 `"How will you use Nyaya Saarathi?"`, subtitle `"Choose the experience that matches your needs."`.
  - 2-column `radiogroup` (`grid-cols-1 md:grid-cols-2 gap-6`):
    - **Card 1 (Individual — Warm Ivory):** Lime icon badge, `"Selected"` cobalt badge when active, `"For Citizens & Clients"`, H2 `"I need legal assistance"`, 2 checklist items, and `"Continue as Individual"` → `/get-started/register/individual`.
    - **Card 2 (Advocate — Midnight Ink):** Dark `bg-ink text-ivory` treatment, lime icon badge, `"Selected"` lime badge when active, `"For Verified Advocates"`, H2 `"I'm a legal professional"`, 2 checklist items, and `"Continue as Advocate"` → `/get-started/register/advocate`.
  - Bottom `"Already have an account? Sign in"` → `/get-started/login` link.
- Shared `AuthNavbar` displays `Back to Get Started` → `/get-started`.
- **Color Usage & Typography:** `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
- **Interactions & Accessibility:** Clicking or pressing `Enter`/`Space` on either `role="radio"` card updates `aria-checked`, toggles the selected border/badge, and persists selection in `sessionStorage`; CTA links route directly to `/get-started/register/individual` and `/get-started/register/advocate`.
