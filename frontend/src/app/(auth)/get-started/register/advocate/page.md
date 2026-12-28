# Professional (Advocate) Registration Page Specification — Nyaya Saarathi (3-Step Wizard)

- **Purpose:** Collect identity, Bar Council credentials, practice jurisdiction, and security details for Advocate registration via a structured 3-step wizard.
- **Google Stitch Design Reference:** `screens/register-professional-redesign/ProfessionalRegistrationRedesign.html` (`node_851082108873597965`).
- **Route:** `/get-started/register/advocate` (`src/app/(auth)/get-started/register/advocate/page.tsx`).
- **Navbar Back Action:** Shared `AuthNavbar` displays `Back to Get Started` → `/get-started`.
- **Viewport & No-Page-Scroll Requirement:**
  - Fits cleanly within desktop (`1440×900`) and laptop (`1024×768`) viewports without vertical or horizontal page scrolling (`scrollHeight <= innerHeight`), because the 3-step wizard displays only one stage at a time alongside the Midnight Ink live profile preview.
  - Stacks cleanly on tablet (`768px`) and mobile (`375px`).
- **3-Step Wizard Field Allocation:**
  1. **`1 / 3 — Basic Information`:**
     - Fields: `Full Name` (required), `Mobile Number` (required, 10+ digits), `Email Address` (required, valid email) with `"Send Email OTP"` / `"Verify OTP"` demo flow and status pill.
     - Actions: `Next` (validates Step 1 fields before advancing to Step 2).
  2. **`2 / 3 — Additional Details`:**
     - Fields: `Professional Category` (`Licensed Lawyer / Advocate`), `Bar Council Enrollment Number` (required), `Area of Practice`, `State`, `City`.
     - Actions: `Back` (returns to Step 1, preserving values) and `Next` (validates Bar Council enrollment number before advancing to Step 3).
  3. **`3 / 3 — Account & Security`:**
     - Fields: `Password` (min 8 chars, visibility toggle), `Confirm Password` (must match, visibility toggle), `Terms & Conditions` and `Privacy Policy` agreement checkbox (`/terms`, `/privacy`).
     - Actions: `Back` (returns to Step 2, preserving values) and `Create Professional Account` (validates Step 3, prevents duplicate submission, displays `role="status"` frontend demo notice).
- **Step Indicator & Sidebar:**
  - Consistent 3-step indicator (`1 / 3 — Basic Information`, `2 / 3 — Additional Details`, `3 / 3 — Account & Security`) matching Individual Registration.
  - Right sidebar (`lg:col-span-4`): Midnight Ink `Live Profile Preview` updating in real time across all steps + `Professional Verification` note.
- **Color Usage & Typography:** `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
