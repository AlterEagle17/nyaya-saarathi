# Individual Registration Page Specification — Nyaya Saarathi (Split Concept)

- **Purpose:** Collect personal, contact, and password details for Individual account registration (Step 2 of 2).
- **Google Stitch Design Reference:** `screens/register-individual-redesign/IndividualRegistrationRedesign.html` (`node_1188313372066004679`).
- **Route:** `/register/individual` (`src/app/(auth)/register/individual/page.tsx`).
- **Layout Structure & Section Arrangement:**
  - Wide 12-column editorial layout (`max-w-7xl`, `grid-cols-1 lg:grid-cols-12 gap-8 items-start`).
  - **Left Column (`lg:col-span-3`):** Onboarding Steps panel showing Step 1 Completed (`Account Type` → `/register` change link) and Step 2 Current (`Personal Details`).
  - **Center Column (`lg:col-span-6`):** `"Individual Account"` lime pill, H1 `"Let's get you started."`, form with `Full Name`, `Email Address`, `Mobile Number`, `Password` + `Confirm Password` (with visibility toggles), Terms & Privacy checkbox (`/terms`, `/privacy`), `"Create Individual Account"` submit button, and `"Back"` (`/register`) link.
  - **Right Column (`lg:col-span-3`):** Midnight Ink `"Why register as an Individual?"` benefits panel with lime shield icon and 3 checklist items.
- **Color Usage & Typography:** `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
- **Validation & Interactions:** Validates full name, email format, 10+ digit mobile number, 8+ char password, password match, and terms acceptance; displays inline cobalt error messages and a `role="status"` frontend demo notice upon valid submission.
- **Responsive Behaviour:** 3-column (`3 + 6 + 3`) on `lg+`, stacked vertically on tablet/mobile.
