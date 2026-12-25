# Home Page Specification — Nyaya Saarathi (2026 AI Redesign)

> **Source of Truth:** Google Stitch Project `16160190394401725497` — Screen `node_6499751561569214867` (`NyayaSaarathiHomeRedesign.html`).

---

## 1. Page Purpose & Target Audience

- **Route:** `/` (`src/app/(public)/page.tsx`, wrapped by `src/app/(public)/layout.tsx` → `PublicLayout`).
- **Purpose:** Serve as the primary public entry point for Nyaya Saarathi, introducing the Indian digital legal-assistance platform's three core capabilities: general AI-assisted legal information, advocate discovery/connection, and organized legal matter management.
- **Target Audience:**
  - **Guests & Individuals:** Citizens seeking understandable procedural legal information, structured request intake, and connection with advocates.
  - **Advocates:** Legal professionals seeking an organized queue of incoming legal requests and a dedicated workspace for matter records.
- **Content Integrity:** Clearly presents platform capabilities without inventing statistics, testimonials, live backend guarantees, or formal legal advice claims.

---

## 2. Design Direction & Visual Identity

- **Aesthetic:** Modern 2026 AI legal-tech editorial layout — clean light canvas, soft lavender accents, crisp 1px borders, high-contrast ink surfaces for focal product previews, and restrained electric-to-violet gradients for primary AI actions.
- **Tone:** Trustworthy, structured, accessible, and calm; avoids generic icon-card grids in favor of asymmetric splits, an open typographic index, a 4-panel bento product showcase, and a connected workflow track.

---

## 3. Color Palette (Exact HEX Values)

| Token | HEX | Usage |
| :--- | :--- | :--- |
| `electric` | `#3867FF` | Primary interactive accent, gradient start, active tabs, step 01/02 accents |
| `violet` | `#7957FF` | Secondary AI accent, gradient end, badges, step 03 accent |
| `cyan` | `#22C7D9` | Status indicator dots, hero pill dot, dark-surface step highlights |
| `lavender` | `#F1EFFF` | Soft tinted containers (hero preview frame, AI bento card, Individual pathway, chat banner) |
| `canvas` | `#FAFBFF` | Primary page background, inset preview surfaces |
| `ink` | `#171A2B` | Primary headings/body text, high-contrast dark cards (Case Management bento, Final CTA, Chatbot header) |
| `muted` | `#687087` | Secondary body copy, captions, inactive navigation links |
| `line` | `#E6E9F4` | 1px card, section, header, and footer borders |
| `white` | `#FFFFFF` | Elevated cards, desktop nav pill, alternate section backgrounds |

- **Gradients & Surface Effects:**
  - **AI Gradient (`.ai-gradient`):** `linear-gradient(135deg, #3867FF 0%, #7957FF 100%)`
  - **AI Gradient Text (`.ai-gradient-text`):** Same 135° gradient clipped to text (`Made Easier`).
  - **Hero Mesh (`.hero-mesh`):** Subtle layered radial gradients using `rgba(121, 87, 255, 0.10)`, `rgba(34, 199, 217, 0.10)`, and `rgba(56, 103, 255, 0.06)`.
  - **Shadows:** `shadow-soft` (`0 12px 36px -12px rgba(23, 26, 43, 0.08)`), `shadow-lift` (`0 20px 50px -16px rgba(56, 103, 255, 0.16)`).

---

## 4. Typography & Font Hierarchy

- **Font Families:**
  - **Display / Headings:** `Plus Jakarta Sans` (`--font-plus-jakarta-sans`, weights `600`, `700`, `800`), falling back to `Inter` and `sans-serif`.
  - **Body / UI:** `Inter` (`--font-inter`, weights `400`, `500`, `600`, `700`), with `Noto Sans` fallback.
- **Scale:**
  - **Hero H1:** `text-4xl sm:text-5xl lg:text-[54px]`, `font-extrabold` (800), `leading-[1.08]`, `tracking-[-0.03em]`.
  - **Section H2:** `text-3xl sm:text-4xl`, `font-bold` (700), `tracking-[-0.025em]`.
  - **Card / Bento H3:** `text-2xl` (bento) or `text-lg` (index/steps), `font-bold` (700).
  - **Eyebrow Labels:** `text-xs font-semibold uppercase tracking-wider`.
  - **Body Copy:** `text-base sm:text-lg` (hero), `text-base` (sections), `text-sm` (cards/lists), `leading-relaxed`.

---

## 5. Navbar Structure & Behavior (`PublicNavbar`)

- **Container:** Sticky `top-0 z-40`, `bg-canvas/90 backdrop-blur-md border-b border-line`, height `h-20` (`80px`), max-width `max-w-7xl mx-auto px-5 sm:px-8 lg:px-10`.
- **Left (Brand):** `40x40px` (`w-10 h-10`) `rounded-xl ai-gradient` icon badge with Lucide `Scale` icon, paired with `Nyaya Saarathi` (`font-display font-bold text-lg text-ink`) and `AI Legal Platform` subtitle (`text-[11px] font-medium text-muted`). Links to `/`.
- **Center (Desktop Nav, `lg:flex`):** Floating white pill (`bg-white border border-line rounded-full px-2 py-1.5 shadow-sm`) containing:
  - `About Us` (`/about`)
  - `Services` (`/services`)
  - `How It Works` (`/how-it-works`)
  - `Resources` (`/resources`)
  - `Contact Us` (`/contact`)
- **Right (Desktop Actions, `lg:flex`):**
  - `Sign In` text link (`/login`)
  - `Get Started` pill button (`rounded-full ai-gradient text-white`) with `ArrowRight` icon (`/register`)
- **Mobile (`lg:hidden`):** `40x40px` (`rounded-xl border border-line bg-white`) hamburger toggle button (`Menu` / `X`) controlling `#mobile-nav-panel` drawer with all 5 navigation links, `Sign In`, and `Get Started`. Auto-closes on route change or link click.

---

## 6. Hero Section Layout & Content

- **Layout:** 12-column asymmetric grid (`lg:col-span-6` left editorial copy + `lg:col-span-6` right layered AI product preview) inside `.hero-mesh` (`pt-14 pb-20 lg:pt-20 lg:pb-28 overflow-x-clip`).
- **Left Column:**
  - Status pill: `bg-lavender border border-violet/15` with `cyan` dot and `"Indian Legal Assistance Platform"`.
  - H1: `"Legal Assistance, Made Easier to Navigate."` (`Made Easier` in `.ai-gradient-text`).
  - Lead paragraph: `"Connect with legal professionals, explore legal information, and manage your legal matters through one organized platform."`
  - Primary CTA row: `"Get Started"` (`/register`, `.ai-gradient` pill with `ArrowRight`) and `"Explore Services"` (`#services`, white pill with `border-line`).
  - Capability strip: 3 inline items (`AI Legal Information`, `Advocate Connection`, `Matter Management`) with Lucide icons (`Bot`, `UserSearch`, `FolderOpen`).
- **Right Column (Layered AI Workspace Preview):**
  - Outer lavender frame (`rounded-3xl bg-lavender/80 p-4 sm:p-6 border border-violet/10`).
  - Primary preview card (`rounded-2xl bg-white border border-line shadow-soft`):
    - Chrome header: `Sparkles` icon in `.ai-gradient`, `"AI Legal Information Assistant"`, `"Procedural guidance • India"`, `"Guest Preview"` badge.
    - Sample conversation: User bubble (`bg-ink text-white`) asking about consumer complaint steps; AI response (`bg-canvas border border-line`) listing 3 numbered procedural steps.
    - Quick action bar: `"Ready to prepare a formal request?"` + `"Open Assistant"` action (opens the Guest AI Chatbot widget).
  - Overlapping floating mini-card (`sm:absolute sm:-bottom-5 sm:-left-5`): `FileText` icon + `"Structured Request Format"` / `"Prepared for advocate review"`.

---

## 7. Section Order (Top to Bottom)

1. **Sticky Navbar** (`PublicNavbar` via `PublicLayout`) + subtle preview notice bar.
2. **Asymmetric Hero + Layered AI Product Preview** (`hero-mesh`).
3. **Editorial Vision & Core Pillars** (`#about`, `bg-white border-y border-line`): 5-col editorial statement + 7-col `2x2` open typographic index (`01`–`04` with `border-l-2` color accents).
4. **Asymmetric Bento Product Showcase** (`#services`, `bg-canvas`):
   - Row 1 (`7 + 5`): `AI Legal Information Assistant` (with interactive topic switcher) + `Legal Request Submission` (mini intake UI preview).
   - Row 2 (`5 + 7`): `Advocate Connection` (mini review queue card) + `Case Management` (high-contrast `bg-ink` card with 3-step matter timeline UI).
5. **How It Works — Process Track** (`#how-it-works`, `bg-white border-y border-line`): 4-step `<ol>` with desktop horizontal gradient connector line (`01 Create an Account`, `02 Submit a Legal Request`, `03 Lawyer Reviews the Request`, `04 Manage Your Legal Matter`).
6. **User Pathways** (`#pathways`, `bg-canvas`): 2-column split cards for `For Individuals` (`bg-lavender/85`, `/register/individual`) and `For Advocates` (`bg-white shadow-soft`, `/register/advocate`), each with 2 checklist items and pill CTA.
7. **Final Call to Action** (`#get-started`, `bg-canvas`): Dark `bg-ink rounded-3xl` banner with subtle electric blur glow, `"Start Navigating"` badge, H2 `"Take Your Next Step With Nyaya Saarathi."`, `"Get Started"` (`/register`), and `"Try Guest AI Assistant"` (opens Guest AI Chatbot).
8. **Footer** (`PublicFooter` via `PublicLayout`) + **Floating Guest AI Chatbot** (`GuestAiChatbot`).

---

## 8. Component Structure & Reusable Components

- **Server Page (`src/app/(public)/page.tsx`):** Renders the static semantic sections and composes interactive client islands.
- **Client Interactive Islands:**
  - `HomeServiceTopicPreview` (`src/components/home/HomeServiceTopicPreview.tsx`): Interactive 3-tab topic switcher (`Consumer Complaint`, `Rental Agreement`, `Written Notice`) inside Bento 1.
  - `OpenChatbotButton` (`src/components/home/OpenChatbotButton.tsx`): Dispatches a custom window event (`nyaya:open-guest-chat`) so Hero `"Open Assistant"` and Final CTA `"Try Guest AI Assistant"` open the floating `GuestAiChatbot` directly.
- **Shared Public Shell Components (Updated to Stitch 2026 AI Redesign):**
  - `PublicLayout` (`src/components/layouts/PublicLayout.tsx`)
  - `PublicNavbar` (`src/components/navigation/PublicNavbar.tsx`)
  - `PublicFooter` (`src/components/navigation/PublicFooter.tsx`)
  - `GuestAiChatbot` (`src/components/navigation/GuestAiChatbot.tsx`)
  - `Logo` (`src/components/common/Logo.tsx` — supports `variant="modern"` or updated Stitch brand styling while keeping compatibility).

---

## 9. Spacing, Sizing, Alignment & Responsive Behavior

- **Container:** `max-w-7xl mx-auto px-5 sm:px-8 lg:px-10`.
- **Section Vertical Rhythm:** `py-20 lg:py-28` for major sections (`py-20 lg:py-24` for About, `pb-20 lg:pb-28` for Final CTA).
- **Grid Breakpoints:**
  - Hero: `grid-cols-1 lg:grid-cols-12` (stacks cleanly below `1024px`; floating mini-card shifts from `sm:absolute` to normal flow `mt-4 sm:mt-0` on narrow mobile).
  - About: `grid-cols-1 lg:grid-cols-12`, inner index `grid-cols-1 sm:grid-cols-2`.
  - Services Bento: `grid-cols-1 lg:grid-cols-12` (`7+5` and `5+7` on desktop, single-column stack on tablet/mobile).
  - How It Works: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` (connector line `hidden lg:block`).
  - Pathways: `grid-cols-1 md:grid-cols-2`.

---

## 10. Button Interactions & Navigation

- **Navbar:** All links route to existing Next.js App Router pages (`/about`, `/services`, `/how-it-works`, `/resources`, `/contact`, `/login`, `/register`).
- **Hero CTAs:** `"Get Started"` → `/register`; `"Explore Services"` → `#services` smooth scroll; `"Open Assistant"` → opens `GuestAiChatbot`.
- **Bento Cards:** `"Learn More"` links route to `/resources`, `#how-it-works`, `#pathways`, and `/how-it-works`; `"View all services"` → `/services`.
- **Pathway CTAs:** `"Get Legal Assistance"` → `/register/individual`; `"Join as an Advocate"` → `/register/advocate`.
- **Final CTA:** `"Get Started"` → `/register`; `"Try Guest AI Assistant"` → opens `GuestAiChatbot`.

---

## 11. Chatbot Behavior (`GuestAiChatbot`)

- **Trigger:** Fixed bottom-right pill (`Ask AI Assistant`, `.ai-gradient`, `bottom-6 right-4 sm:right-6 z-50`). Also opens when listening for `nyaya:open-guest-chat`.
- **Window:** `w-[calc(100vw-2rem)] sm:w-96`, `rounded-2xl bg-white border border-line shadow-lift`, `bg-ink` header with `Scale` icon, `"Guest Mode • Text Only"` subtitle, and minimize (`X`) button.
- **Interactive Features:** Displays welcome message, 4 suggested prompt chips, user/AI message bubbles, demo preview replies on submit, and a `"Sign In"` CTA (`/login`) in the `bg-lavender/70` footer strip.

---

## 12. Mobile & Tablet Adaptations

- **Mobile (`375px`):** Single-column stacking across all sections; no horizontal overflow (`overflow-x-clip` on hero, `w-[calc(100vw-2rem)]` on chatbot); hamburger drawer replaces desktop nav pill; floating hero mini-card flows cleanly below preview window on `< 640px`.
- **Tablet (`768px`):** `2`-column grids for Core Pillars, How It Works (`sm:grid-cols-2`), and User Pathways (`md:grid-cols-2`); Bento cards stack cleanly at full width.
- **Laptop (`1024px`) & Desktop (`1440px`):** Full 12-column asymmetric Hero, `7+5` / `5+7` Bento rows, 4-column connected Process Track, and centered desktop nav pill.

---

## 13. Accessibility & Interaction States

- Semantic landmarks (`<header>`, `<nav aria-label>`, `<main>`, `<section>`, `<footer>`) and ordered heading hierarchy (`h1` → `h2` → `h3`).
- Keyboard-accessible controls with `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric`.
- `role="tablist"` and `role="tab"` with `aria-selected` on the Bento AI topic switcher.
- `aria-expanded` and `aria-controls` on mobile menu toggle and floating chatbot toggle.
- `aria-hidden="true"` on decorative icons, gradient bars, and connector lines.
- Respects `prefers-reduced-motion` via `globals.css`.
