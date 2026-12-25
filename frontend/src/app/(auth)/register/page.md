# Select Account Type Page Specification — Nyaya Saarathi (Split Concept)

- **Purpose:** Allow new users to choose between an Individual account and a Legal Professional (Advocate) account as Step 1 of 2.
- **Google Stitch Design Reference:** `screens/register-redesign/SelectAccountTypeRedesign.html` (`node_1928892461082773506`).
- **Route:** `/register` (`src/app/(auth)/register/page.tsx`).
- **Layout Structure & Section Arrangement:**
  - Centered `max-w-5xl` editorial role-selection canvas.
  - Header block: Lime badge `"Step 1 of 2 • Choose Your Role"`, H1 `"How will you use Nyaya Saarathi?"`, subtitle `"Choose the experience that matches your needs."`.
  - 2-column `radiogroup` (`grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8`):
    - **Card 1 (Individual — Warm Ivory):** Lime icon badge, `"Selected"` cobalt badge when active, `"For Citizens & Clients"`, H2 `"I need legal assistance"`, 2 checklist items, and `"Continue as Individual"` → `/register/individual`.
    - **Card 2 (Advocate — Midnight Ink):** Dark `bg-ink text-ivory` treatment, lime icon badge, `"Selected"` lime badge when active, `"For Verified Advocates"`, H2 `"I'm a legal professional"`, 2 checklist items, and `"Continue as Advocate"` → `/register/advocate`.
  - Bottom `"Already have an account? Sign in"` → `/login` link.
- **Color Usage & Typography:** `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
- **Interactions & Accessibility:** Clicking or pressing `Enter`/`Space` on either `role="radio"` card updates `aria-checked`, toggles the selected border/badge, and persists selection in `sessionStorage`; CTA links route directly to `/register/individual` and `/register/advocate`.
- **Responsive Behaviour:** 2-column grid on `md+`, single-column stack on mobile (`375px`).
