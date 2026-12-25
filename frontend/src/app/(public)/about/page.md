# About Us Page Specification — Nyaya Saarathi (Editorial Redesign)

> **Source of Truth:** Google Stitch Project `16160190394401725497` — Screen `node_15578992605459783891` (`AboutUsRedesign.html`, Editorial Redesign).

---

## 1. Page Purpose & Content Hierarchy

- **Route:** `/about` (`src/app/(public)/about/page.tsx`, wrapped by `src/app/(public)/layout.tsx` → `PublicLayout`).
- **Purpose:** Introduce Nyaya Saarathi's mission, vision, dual-audience rationale (Individuals and Advocates), guiding core values, and commitment to accessible legal assistance across India.
- **Content Hierarchy:**
  1. Asymmetric Editorial Hero (`About Nyaya Saarathi` + `Legal Navigation Architecture` panel).
  2. Mission & Vision asymmetric split (`Our Mission` on Warm Ivory + `Our Vision` on Midnight Ink).
  3. `Why Nyaya Saarathi?` two-audience editorial composition (`For Individuals` + `For Advocates`).
  4. `Our Core Values` typographic editorial index (`01 Trust & Integrity`, `02 Plain-Spoken Clarity`, `03 Dignified Craft`).
  5. `Our Commitment` full-width Midnight Ink closing section with `/services` and `/contact` CTAs.

---

## 2. Four-Colour Palette & Usage

Only these four core colours (and their opacity variants) are used:

| Colour | Hex | Token | Usage |
| :--- | :--- | :--- | :--- |
| **Midnight Ink** | `#17212B` | `ink` | Primary headings/text, Hero architecture header, `Our Vision` panel, `Our Commitment` full-width band, `For Advocates` left border, thin structural dividers (`ink/15`, `ink/20`) |
| **Cobalt Blue** | `#315CFF` | `cobalt` | Primary CTA buttons (`Explore Services`), section eyebrows, `Our Mission` top border, `For Individuals` left border, numbered index labels (`01`–`03`) |
| **Warm Ivory** | `#F6F5F0` | `ivory` | Primary page background, Hero architecture body, `Our Mission` section, `Our Core Values` rows, text on Midnight Ink panels |
| **Soft Lime** | `#C8E6A0` | `lime` | Hero label (`Indian Digital Legal Platform`), `India` badge, `02 / Our Vision` badge, `Our Commitment` label, subtle indicator dots |

---

## 3. Typography & Font Hierarchy

- **Headings (`font-display`):** `Manrope` (`--font-manrope`), falling back to `Inter` and `sans-serif`.
- **Body & UI (`font-body`):** `Inter` (`--font-inter`).
- **Scale:**
  - **Hero H1:** `font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.03em] text-ink`
  - **Section H2:** `font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em]`
  - **Value Index Numbers:** `font-display font-bold text-2xl text-cobalt`
  - **Value H3:** `font-display font-semibold text-xl text-ink`
  - **Eyebrow Labels:** `text-[11px] font-semibold uppercase tracking-[0.12em]`
  - **Body Copy:** `text-base sm:text-lg leading-relaxed` (Hero/Mission), `text-base leading-relaxed` (sections)

---

## 4. Navbar & Active Navigation State

- Reuses the shared `PublicNavbar` via `PublicLayout`.
- Sticky `top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-ink/15`, height `h-20`.
- `About Us` (`/about`) is highlighted as the active navigation item (`font-semibold text-cobalt`).
- Includes mobile drawer toggle (`Menu` / `X`), `Sign In` (`/login`), and `Get Started` (`/register`).

---

## 5. Asymmetric Editorial Hero & Legal Navigation Architecture

- **Layout:** `pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-ink/15`, 12-column grid (`lg:col-span-7` left + `lg:col-span-5` right).
- **Left Column:**
  - Lime label (`bg-lime text-ink`): `"Indian Digital Legal Platform"`.
  - H1: `"About Nyaya Saarathi"`.
  - Description: `"Nyaya Saarathi is an Indian digital legal assistance platform built to make legal information, advocate discovery, and matter organization simpler and more approachable for both individuals and legal professionals."`
  - Actions: `"Explore Services"` (`bg-cobalt text-ivory rounded-sm`, → `/services`) and `"Mission & Vision"` (`border border-ink/25 rounded-sm`, → `#mission-vision`).
- **Right Column (`Legal Navigation Architecture`):**
  - `border border-ink/20 rounded-sm bg-ivory` container.
  - `bg-ink text-ivory` header with `Scale` icon (`text-lime`), `"Legal Navigation Architecture"`, `"Structured access for citizens & advocates"`, and `"India"` lime badge.
  - Three divided pillars (`divide-y divide-ink/15`):
    1. `01` (`bg-lime text-ink`) — `Legal Information`
    2. `02` (`bg-cobalt text-ivory`) — `Advocate Discovery`
    3. `03` (`bg-ink text-ivory`) — `Matter Organization`

---

## 6. Mission & Vision Split Layout (`#mission-vision`)

- **Layout:** `py-16 lg:py-24 border-b border-ink/15`, 12-column asymmetric split (`7 + 5`).
- **Our Mission (`lg:col-span-7`, Warm Ivory, `pt-7 border-t-2 border-cobalt`):**
  - Eyebrow `01 / Our Mission` + `Flag` icon.
  - Mission statement and 3 supporting principles (`border-t border-ink/15 grid-cols-1 sm:grid-cols-3`): `Clear Legal Awareness`, `Structured Request Intake`, `Organized Workflows`.
- **Our Vision (`lg:col-span-5`, `bg-ink text-ivory rounded-sm p-8 sm:p-10`):**
  - Lime badge `02 / Our Vision` + `Eye` icon (`text-lime`).
  - Vision statement and closing lime highlight: `"Clarity for individuals, focus for advocates."`

---

## 7. Why Nyaya Saarathi?

- **Layout:** `py-16 lg:py-24 border-b border-ink/15`, 12-column split (`lg:col-span-5` intro + `lg:col-span-7` two-audience editorial blocks).
- **Right Column:**
  - `For Individuals` (`pl-6 border-l-2 border-cobalt`): explains how the platform simplifies first steps and connects citizens with advocates.
  - `For Advocates` (`pl-6 border-l-2 border-ink`): explains structured request review, case notes/milestones, and client communication.

---

## 8. Core Values Typographic Index

- **Layout:** `py-16 lg:py-24 border-b border-ink/15`, structured `border-t border-ink/20` editorial ledger (no 3-card grid):
  - `01` — `Trust & Integrity`
  - `02` — `Plain-Spoken Clarity`
  - `03` — `Dignified Craft`

---

## 9. Midnight Ink Commitment Section

- **Layout:** Full-width `bg-ink text-ivory py-16 lg:py-24`.
- **Content:** Lime badge `"Our Commitment"`, H2 `"Our Commitment to Accessible Legal Assistance"`, supporting paragraph, and two actions:
  - `"Explore Services"` (`bg-cobalt text-ivory hover:bg-lime hover:text-ink`, → `/services`)
  - `"Contact Us"` (`border border-ivory/30 text-ivory hover:border-ivory`, → `/contact`)

---

## 10. Footer & Floating Guest Chatbot

- Reuses shared `PublicFooter` and `GuestAiChatbot` via `PublicLayout`.
- Footer maintains 3-column layout (`Platform`, `Governance & Legal`, brand description, copyright, and informational disclaimer).
- Floating `GuestAiChatbot` provides `Ask AI Assistant` toggle, `bg-ink` header (`Guest Mode — Text Only`), message input, demo reply handling, and `/login` sign-in prompt.

---

## 11. Responsive Behaviour, Interactions & Accessibility

- **Breakpoints:** Verified at `1440px`, `1024px`, `768px`, and `375px` with zero horizontal overflow.
- **Stacking:** Hero, Mission & Vision, Why Nyaya Saarathi, Core Values rows, and Commitment CTAs stack cleanly on narrow viewports.
- **Accessibility:** Semantic `<section>`, `<article>`, ordered `h1` → `h2` → `h3` headings, `aria-hidden="true"` on decorative icons/dots, and visible `focus-visible:ring-2 focus-visible:ring-cobalt` focus rings.
