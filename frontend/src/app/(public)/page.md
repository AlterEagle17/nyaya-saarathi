# Home Page Specification — Nyaya Saarathi (Editorial Redesign)

> **Source of Truth:** Google Stitch Project `16160190394401725497` — Screen `node_6499751561569214867` (`NyayaSaarathiHomeRedesign.html`, Editorial Redesign).

---

## 1. Visual Design & Design Direction

- **Route:** `/` (`src/app/(public)/page.tsx`, wrapped by `src/app/(public)/layout.tsx` → `PublicLayout`).
- **Direction:** Crisp, restrained editorial legal-tech layout built on a strict four-colour system, thin 1px structural rules (`border-ink/15`, `border-ink/20`), small sharp corners (`rounded-sm`), and high-contrast Midnight Ink bands that anchor the Services and Individual Portal sections.
- **Avoids:** Repetitive rounded SaaS cards, multi-colour gradients, drop-shadow bloat, glow effects, and unverified legal claims or invented metrics.

---

## 2. Four-Colour Palette & Usage

Only these four core colours (and their opacity variants) are used across the Home Page and public shell:

| Colour | Hex | Token | Usage |
| :--- | :--- | :--- | :--- |
| **Midnight Ink** | `#17212B` | `ink` | Primary body/heading text, dark Services band, Individual Portal panel, Chatbot header & toggle, structural borders (`ink/15`, `ink/20`, `ink/25`) |
| **Cobalt Blue** | `#315CFF` | `cobalt` | Primary CTA buttons (`Get Started`, `Join as an Advocate`), section eyebrow labels, active links, user chat bubbles |
| **Warm Ivory** | `#F6F5F0` | `ivory` | Main page background, sticky header, light surface panels, Advocate Portal, text on dark Midnight Ink surfaces (`ivory`, `ivory/75`) |
| **Soft Lime** | `#C8E6A0` | `lime` | Editorial badges (`Indian Legal Assistance Platform`, `Guest Preview`, `STEP 01`, `Individual Portal`), active AI topic tab, status dots, `Get Legal Assistance` CTA |

---

## 3. Typography & Font Hierarchy

- **Headings (`font-display`):** `Manrope` (`--font-manrope`), falling back to `Inter` and `sans-serif`.
- **Body & UI (`font-body`):** `Inter` (`--font-inter`), with `Noto Sans` fallback.
- **Hierarchy:**
  - **Hero H1:** `font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-[-0.03em] text-ink`
  - **Section H2:** `font-display font-semibold text-3xl sm:text-4xl tracking-[-0.02em] text-ink` (or `font-bold` on Final CTA)
  - **Service / Card H3:** `font-display font-semibold text-2xl` (Services) / `text-lg` (How It Works) / `text-base` (Ledger)
  - **Eyebrow Labels:** `text-[11px] font-semibold uppercase tracking-[0.12em]`
  - **Body Copy:** `text-base sm:text-lg leading-relaxed text-ink/75` (Hero), `text-base` / `text-sm` (sections/cards)

---

## 4. Navbar & Responsive Navigation (`PublicNavbar`)

- **Container:** Sticky `top-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-ink/15`, height `h-20`, `max-w-7xl mx-auto px-5 sm:px-8 lg:px-10`.
- **Brand (Left):** `w-9 h-9 rounded-sm bg-ink text-ivory` icon box (`Scale` icon) + `Nyaya Saarathi` (`font-display font-bold text-lg text-ink`) + `Legal Assistance Platform` (`text-[11px] font-medium text-ink/60`).
- **Desktop Links (`hidden lg:flex items-center gap-7`):** Clean editorial text links (`About Us` → `/about`, `Services` → `/services`, `How It Works` → `/how-it-works`, `Resources` → `/resources`, `Contact Us` → `/contact`) — no floating pill wrapper.
- **Desktop Actions (`hidden lg:flex items-center gap-5`):** `Sign In` (`/login`) + `Get Started` (`rounded-sm bg-cobalt text-ivory hover:bg-ink`, links to `/register`).
- **Mobile (`lg:hidden`):** `w-10 h-10 rounded-sm border border-ink/20 bg-ivory` toggle button opening `#mobile-nav-panel` with full-width divided links, `Sign In`, and `Get Started`.

---

## 5. Hero Section & AI Assistant Preview

- **Layout:** Asymmetric 12-column grid (`lg:col-span-7` editorial copy + `lg:col-span-5` AI Assistant preview), `pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-ink/15`.
- **Left Column:**
  - Lime badge (`bg-lime text-ink`): `"Indian Legal Assistance Platform"` with `ink` square dot.
  - H1: `"Legal Assistance, Made Easier to Navigate."`
  - Subtitle: `"Connect with legal professionals, explore legal information, and manage your legal matters through one organized platform."`
  - Actions: `"Get Started"` (`bg-cobalt text-ivory rounded-sm`, `/register`) and `"Explore Services"` (`border border-ink/25 rounded-sm`, `#services`).
  - Editorial Feature Strip (`border-t border-ink/15 grid-cols-1 sm:grid-cols-3`): `AI Legal Information` (`bg-cobalt` dot), `Advocate Connection` (`bg-ink` dot), `Matter Management` (`bg-lime border border-ink/30` dot).
- **Right Column (Crisp AI Legal Assistant Product Preview):**
  - `border border-ink/20 rounded-sm bg-ivory` frame.
  - `bg-ink text-ivory` header with `MessageSquare` icon (`text-lime`), `"AI Legal Information Assistant"`, `"Procedural guidance • India"`, and `"Guest Preview"` lime badge.
  - Conversation body: Cobalt user bubble (`"What basic steps are involved in filing a consumer complaint?"`), structured Procedural Outline (`01`–`03` with `bg-lime` step tags), and footer action `"Open Guest Assistant"` (opens the floating `GuestAiChatbot`).

---

## 6. Why Nyaya Saarathi Section (`#about`)

- **Layout:** `py-16 lg:py-24 border-b border-ink/15`, 12-column split (`lg:col-span-5` editorial intro + `lg:col-span-7` 4-row structured ledger with `border-t border-ink/20` and `border-b border-ink/15` rows — no 4-card grid).
- **Ledger Rows:**
  - `01` — `Legal Information`: `"Explore general legal information."`
  - `02` — `Advocate Connection`: `"Connect with legal professionals."`
  - `03` — `Organized Case Management`: `"Keep legal matter information organized."`
  - `04` — `AI Legal Assistance`: `"Explore legal information with AI-powered support."`

---

## 7. Services Section & Midnight Ink Dark Layout (`#services`)

- **Header:** `"SERVICES"` eyebrow, `"Explore Our Services"` H2, subtitle, and `"View all services"` link (`/services`).
- **Band 1 — Midnight Ink Split (`bg-ink text-ivory rounded-sm border border-ink grid-cols-1 lg:grid-cols-12`):**
  - **Left (`lg:col-span-7`, `lg:border-r border-ivory/15`):** `AI Legal Information Assistant` with `"Conversational Support"` lime badge, interactive 3-tab topic switcher (`Consumer Complaint`, `Rental Agreement`, `Written Notice` using `bg-lime text-ink` active tab and `border-ivory/20` inactive tabs), and `"Learn More"` lime link (`/resources`).
  - **Right (`lg:col-span-5`):** `Legal Request Submission` with `"Structured Intake"` eyebrow, `"Request Summary"` preview (`Prepared` cobalt badge, `Matter Category: Civil / Consumer`, `Supporting Context: Timeline & Notes`), and `"Learn More"` lime link (`#how-it-works`).
- **Band 2 — Warm Ivory Editorial Split (`grid-cols-1 lg:grid-cols-12 gap-8`):**
  - **Left (`lg:col-span-6`):** `Advocate Connection` featuring chamber photography (`/images/landing/hero-judicial-pillars.png` via `next/image`) alongside `"Professional Review"` copy, `"Bar Council verified"` label, and `"Learn More"` cobalt link (`#pathways`).
  - **Right (`lg:col-span-6`):** `Case Management` featuring `"Dedicated Workspace"` copy, 3-row Matter Timeline table (`01. Request Submitted` → `Logged` lime badge, `02. Advocate Assigned` → `Active Review`, `03. Notes & Documents` → `Organized`), and `"Learn More"` cobalt link (`/how-it-works`).

---

## 8. How It Works Section (`#how-it-works`)

- **Layout:** `py-16 lg:py-24 border-b border-ink/15`.
- **Steps (`<ol class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">`):**
  - `STEP 01` (`border-t-2 border-cobalt`, `bg-lime` badge): `Create an Account`
  - `STEP 02` (`border-t-2 border-ink/25`, `bg-ink/10` badge): `Submit a Legal Request`
  - `STEP 03` (`border-t-2 border-ink/25`, `bg-ink/10` badge): `Lawyer Reviews the Request`
  - `STEP 04` (`border-t-2 border-ink/25`, `bg-ink/10` badge): `Manage Your Legal Matter`

---

## 9. Individual & Advocate Pathways (`#pathways`)

- **Layout:** `py-16 lg:py-24 border-b border-ink/15`, 2-column unified split (`grid-cols-1 md:grid-cols-2 border border-ink/20 rounded-sm overflow-hidden`).
- **For Individuals (`bg-ink text-ivory`):** Lime `"Individual Portal"` badge, 2 checklist items with lime `Check` icons, and `"Get Legal Assistance"` lime CTA (`/register/individual`).
- **For Advocates (`bg-ivory text-ink border-t md:border-t-0 md:border-l border-ink/20`):** Cobalt `"Advocate Portal"` badge, 2 checklist items with cobalt `Check` icons, and `"Join as an Advocate"` cobalt CTA (`/register/advocate`).

---

## 10. Final CTA & Footer

- **Final CTA (`#get-started`):** `py-16 lg:py-24 border-b border-ink/15` horizontal split with `w-10 h-1 bg-lime` rule, `"Take Your Next Step With Nyaya Saarathi."`, `"Get Started"` (`/register`, cobalt button), and `"Try Guest AI Assistant"` (outline button opening `GuestAiChatbot`).
- **Footer (`PublicFooter`):** `bg-ivory pt-14 pb-24`, 3-column grid (`5 + 3 + 4`), Platform links (`/about`, `/services`, `/how-it-works`, `/resources`, `/contact`), Governance & Legal links (`/privacy`, `/terms`, `/resources`, `/register`), and bottom copyright + informational disclaimer.

---

## 11. Guest Chatbot Interface (`GuestAiChatbot`)

- **Trigger:** Fixed bottom-right (`bottom-5 right-4 sm:right-6 z-50`), `h-11 rounded-sm bg-ink text-ivory border border-ink hover:bg-cobalt`, with `w-2 h-2 rounded-sm bg-lime` indicator and `"Ask AI Assistant"`. Also listens for `nyaya:open-guest-chat`.
- **Window:** `w-[calc(100vw-2rem)] sm:w-96 rounded-sm bg-ivory border border-ink/25`.
  - `bg-ink text-ivory` header with `bg-lime text-ink` `Scale` badge, `"AI Legal Assistant"` / `"Guest Mode — Text Only"`, and close (`X`) button.
  - Scrollable `bg-ivory` message history with welcome prompt, suggested prompt buttons, cobalt user bubbles, and bordered AI demo replies.
  - `bg-lime/35` sign-in strip with `"Sign In"` (`bg-ink text-ivory` → `/login`).
  - Input form with `rounded-sm` input and `bg-cobalt text-ivory` send button.
- **Preview Notice:** Clearly indicates guest text-only preview mode; no live AI backend is connected.

---

## 12. Responsive Behaviour

- **Desktop (`1440px`) & Laptop (`1024px`):** Full 12-column asymmetric Hero, 5+7 Why Nyaya Saarathi ledger, 7+5 Midnight Ink Services band, 6+6 Ivory Services split, 4-column How It Works, and 50/50 Pathways split.
- **Tablet (`768px`):** 2-column How It Works and Pathways; stacked Hero, Ledger, and Services bands with clean horizontal rules.
- **Mobile (`375px`):** Single-column layout across all sections; hamburger nav drawer; chatbot stays within `calc(100vw - 2rem)`; zero horizontal overflow.

---

## 13. Interactive States & Accessibility

- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and strict heading hierarchy (`h1` → `h2` → `h3`).
- Visible keyboard focus rings (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt`).
- `role="tablist"`, `role="tab"`, and `aria-selected` on the Services AI topic switcher.
- `aria-expanded` and `aria-controls` on mobile nav toggle and guest chatbot toggle.
- `aria-hidden="true"` on decorative indicators and icons; `next/image` with descriptive `alt` text for chamber photography.
