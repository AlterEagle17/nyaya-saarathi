# Services Page Specification — Nyaya Saarathi (Editorial Redesign)

> **Source of Truth:** Google Stitch Project `16160190394401725497` — Screen `node_8001356824741869795` (`ServicesRedesign.html`, Editorial Redesign).

---

## 1. Page Purpose & Target Audience

- **Route:** `/services` (`src/app/(public)/services/page.tsx`, wrapped by `src/app/(public)/layout.tsx` → `PublicLayout`).
- **Purpose:** Present Nyaya Saarathi's six core legal-assistance capabilities in a structured editorial hierarchy, distinguishing guest-accessible information tools from signed-in and advocate-assisted workflows.
- **Target Audience:** Citizens exploring legal information and request intake, and advocates reviewing how matters are structured and managed.

---

## 2. Four-Colour Palette, Typography & Visual Hierarchy

- **Palette:** Strict 4-colour editorial system: Midnight Ink (`#17212B` / `ink`), Cobalt Blue (`#315CFF` / `cobalt`), Warm Ivory (`#F6F5F0` / `ivory`), Soft Lime (`#C8E6A0` / `lime`).
- **Typography:** `Manrope` (`font-display`) for headings (`text-4xl sm:text-5xl lg:text-[54px]` Hero H1, `text-3xl sm:text-4xl` section H2, `text-xl`–`text-3xl` service titles); `Inter` (`font-body`) for body copy and UI labels.
- **Spacing & Borders:** `max-w-7xl mx-auto px-5 sm:px-8 lg:px-10`, `py-16 lg:py-24` sections, crisp `rounded-sm` corners, thin `border-ink/15` / `border-ink/20` rules.

---

## 3. Section-by-Section Content & Layout

1. **Hero Section (`pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-ink/15`):**
   - Left (`lg:col-span-7`): Lime `"Our Services"` label, H1 `"Legal Support, Structured Around Your Needs."`, supporting description, `"Get Started"` (`/register`, `bg-cobalt text-ivory`) and `"Browse All 6 Services"` (`#services-overview`, `border-ink/25`) CTAs.
   - Right (`lg:col-span-5`): Midnight Ink `Legal-Service Ecosystem` panel (`3 Stages`: `01 Information & Guides`, `02 Advocate Connection`, `03 Matter Management`).
2. **Featured Service 01 — AI Legal Information Assistant (`bg-ink text-ivory rounded-sm`):**
   - Left (`lg:col-span-6`): `"01 / Featured Service"` lime badge, `"Guest & Signed-In Access"`, H2 `"AI Legal Information Assistant"`, description, and `"Learn More"` CTA (`/resources` or opens Guest AI Assistant via `OpenChatbotButton` / `/resources`). Note: links to `/resources` (and/or opens Guest AI Assistant). Let's link `"Learn More"` to `/resources` or open the Guest AI Chatbot — in Stitch it linked to `GuestAIAssistant.html`; in Next.js, opening the `GuestAiChatbot` via `OpenChatbotButton` or linking to `/resources` keeps all destinations valid without inventing routes. Using `OpenChatbotButton` (or `/resources`) — let's check: the prompt says "All CTA buttons must navigate to the correct existing routes... Guest chatbot must open and close correctly." Linking `"Learn More"` to `/resources` or opening Guest Assistant: let's link to `/resources` for `"Learn More"` (matching the existing Services page destination for AI Legal Information Assistant) while keeping the interactive topic selector in the right column!
   - Right (`lg:col-span-6`): Interactive 3-tab topic selector (`ServicesTopicSelector` client component) with `Consumer Rights`, `FIR Procedures`, `Constitutional Duties` updating the question and description.
3. **Asymmetric Two-Column Editorial Split (`02` & `03`):**
   - **02 — Legal Request Submission (`lg:col-span-6`, `pt-7 border-t-2 border-cobalt`):** Description, `Structured Intake Fields` preview (`Prepared` lime badge, `Legal Concern & Category: Required`, `Key Background Details: Chronological`), and `"Learn More"` → `/how-it-works`.
   - **03 — Advocate Connection (`lg:col-span-6`, `border border-ink/20 rounded-sm`):** Description, `"Qualified advocates across India"` footer, and `"Learn More"` → `/how-it-works`.
4. **Structured Editorial Service Index (`04`, `05`, `06`, `border-t border-ink/20`):**
   - **04 — Case Management:** Description + `"Learn More"` → `/how-it-works`.
   - **05 — Legal Resources and Guides:** Description + `"Learn More"` → `/resources`.
   - **06 — Document and Evidence Sharing:** Includes `"Signed-In Users"` lime badge, description, and `"Learn More"` → `/login`.
5. **Closing CTA (`bg-ink text-ivory py-16 lg:py-24`):**
   - `"Next Step"` lime badge, H2 `"Find the Right Starting Point for Your Legal Matter."`, `"Get Started"` (`/register`), and `"Contact Us"` (`/contact`).

---

## 4. Interactive Elements, Shared Components & Responsive Behaviour

- **Shared Components Reused:** `PublicLayout`, `PublicNavbar` (`Services` active), `PublicFooter`, `GuestAiChatbot`.
- **Interactive Client Component:** `ServicesTopicSelector` (`src/components/services/ServicesTopicSelector.tsx`) with `role="tablist"`, `role="tab"`, `aria-selected`, and `role="tabpanel"`.
- **Responsive:** Tested at `1440px`, `1024px`, `768px`, and `375px` — stacks cleanly from multi-column desktop grids to single-column mobile rows with zero horizontal overflow.
