# Individual Registration Page Specification — Nyaya Saarathi (3-Step Wizard)

- **Purpose:** Collect personal, contact, and security details for Individual account registration via a structured 3-step wizard.
- **Google Stitch Design Reference:** `screens/register-individual-redesign/IndividualRegistrationRedesign.html` (`node_1188313372066004679`).
- **Route:** `/get-started/register/individual` (`src/app/(auth)/get-started/register/individual/page.tsx`).
- **Viewport & No-Page-Scroll Requirement:**
  - Fits cleanly within desktop (`1440×900`) and laptop (`1024×768`) viewports without vertical or horizontal page scrolling (`scrollHeight <= innerHeight`), because each step renders only its focused subset of fields.
  - Stacks cleanly on tablet (`768px`) and mobile (`375px`).
- **3-Step Wizard Field Allocation:**
  1. **`1 / 3 — Basic Information`:**
     - Fields: `Full Name` (required), `Email Address` (required, valid email format).
     - Actions: `Next` (validates Step 1 fields before advancing to Step 2) and `Change Role` link (`/get-started/register`); shared `AuthNavbar` displays `Back to Get Started` → `/get-started`.
  2. **`2 / 3 — Additional Details`:**
     - Fields: `Mobile Number` (required, at least 10 digits).
     - Actions: `Back` (returns to Step 1, preserving values) and `Next` (validates Step 2 before advancing to Step 3).
  3. **`3 / 3 — Account & Security`:**
     - Fields: `Password` (min 8 chars, visibility toggle), `Confirm Password` (must match, visibility toggle), `Terms & Conditions` and `Privacy Policy` agreement checkbox (`/terms`, `/privacy`).
     - Actions: `Back` (returns to Step 2, preserving values) and `Create Individual Account` (validates Step 3, prevents duplicate submission, displays `role="status"` frontend demo notice).
- **Step Indicator:**
  - Consistent 3-step progress bar/list displaying `1 / 3 — Basic Information`, `2 / 3 — Additional Details`, `3 / 3 — Account & Security`, highlighting the active step (`bg-cobalt text-ivory`), marking completed steps (`bg-lime text-ink` with `Check`), and styling upcoming steps (`border-ink/20 text-ink/60`).
- **Layout & Color Usage:**
  - 12-column editorial layout (`lg:col-span-3` 3-step progress sidebar, `lg:col-span-6` wizard form card, `lg:col-span-3` Midnight Ink `"Why register as an Individual?"` panel).
  - `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
