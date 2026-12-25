# How It Works Page Specification — Nyaya Saarathi (Editorial Redesign)

> **Source of Truth:** Google Stitch Project `16160190394401725497` — Screen `node_8888993152232986805` (`HowItWorksRedesign.html`, Editorial Redesign).

---

## 1. Page Purpose & Target Audience

- **Route:** `/how-it-works` (`src/app/(public)/how-it-works/page.tsx`, wrapped by `src/app/(public)/layout.tsx` → `PublicLayout`).
- **Purpose:** Walk visitors through the four-step legal assistance journey from account creation to matter management, and contrast the Individual and Advocate portal experiences.
- **Target Audience:** Prospective individual users and advocates evaluating how Nyaya Saarathi structures intake, review, and matter organization.

---

## 2. Four-Colour Palette, Typography & Visual Hierarchy

- **Palette:** Strict 4-colour editorial system: Midnight Ink (`#17212B` / `ink`), Cobalt Blue (`#315CFF` / `cobalt`), Warm Ivory (`#F6F5F0` / `ivory`), Soft Lime (`#C8E6A0` / `lime`).
- **Typography:** `Manrope` (`font-display`) for headings and step numbers; `Inter` (`font-body`) for descriptions and metadata.
- **Layout:** `max-w-7xl mx-auto px-5 sm:px-8 lg:px-10`, `py-16 lg:py-24` sections, crisp `rounded-sm` borders (`border-ink/15`, `border-ink/20`).

---

## 3. Section-by-Section Content & Layout

1. **Asymmetric Editorial Hero (`pt-14 pb-16 lg:pt-20 lg:pb-24 border-b border-ink/15`):**
   - Left (`lg:col-span-7`): Lime `"How It Works"` label, H1 `"A Clear Path to Legal Assistance"`, supporting description, `"Get Started"` (`/register`, `bg-cobalt text-ivory`) and `"View 4-Step Process"` (`#process`, `border-ink/25`) CTAs.
   - Right (`lg:col-span-5`): Midnight Ink `Matter Progression` overview panel (`4 Steps` lime badge) showing steps `01`–`04` (`Profile`, `Intake`, `Review`, `Workspace`).
2. **Four-Step Process (`#process`, `<ol className="border-t border-ink/20">`):**
   - Structured editorial rows (`grid-cols-1 lg:grid-cols-12` per step, not generic cards):
     - **01 — Create Your Account:** `Sign up as an individual seeking legal assistance or register as an advocate ready to review incoming matters.` (`Role-Based Portal` / `Individual / Advocate`).
     - **02 — Submit a Legal Request:** `Share the key context, category, and relevant background of your legal matter in a clear, structured request.` (`Structured Request Form` / `Category & Context`).
     - **03 — Connect with an Advocate:** `An advocate reviews your request details, evaluates how they can assist, and guides you on the next procedural steps.` (`Advocate Review` / `Procedural Guidance`).
     - **04 — Manage Your Legal Matter:** `Keep matter updates, timelines, documents, and next steps organized in one structured workspace.` (`Dedicated Workspace` / `Organized` lime badge).
3. **Role-Based Experience (`py-16 lg:py-24` contrasting split):**
   - **For Individuals (`bg-ink text-ivory`):** `"Individual Experience"` lime badge, description, and `"Get Legal Assistance"` lime CTA (`/register/individual`).
   - **For Advocates (`bg-ivory text-ink border-t md:border-t-0 md:border-l border-ink/20`):** `"Advocate Experience"` cobalt badge, description, and `"Join as an Advocate"` cobalt CTA (`/register/advocate`).

---

## 4. Shared Components, Navigation & Responsive Behaviour

- **Shared Components Reused:** `PublicLayout`, `PublicNavbar` (`How It Works` active), `PublicFooter`, `GuestAiChatbot`.
- **Navigation:** `"Get Started"` → `/register`; `"View 4-Step Process"` → `#process` smooth scroll; `"Get Legal Assistance"` → `/register/individual`; `"Join as an Advocate"` → `/register/advocate`.
- **Responsive & Accessibility:** Verified at `1440px`, `1024px`, `768px`, and `375px` with zero horizontal overflow; uses semantic `<ol>` for ordered steps, `aria-hidden="true"` on decorative icons, and `focus-visible:ring-2 focus-visible:ring-cobalt` focus rings.
