# Professional (Advocate) Registration Page Specification — Nyaya Saarathi (Split Concept)

- **Purpose:** Collect identity, Bar Council credentials, practice jurisdiction, and security details for Advocate registration (Step 2 of 2).
- **Google Stitch Design Reference:** `screens/register-professional-redesign/ProfessionalRegistrationRedesign.html` (`node_851082108873597965`).
- **Route:** `/register/advocate` (`src/app/(auth)/register/advocate/page.tsx`).
- **Layout Structure & Section Arrangement:**
  - Wide `max-w-7xl` onboarding workspace with top header (`"Advocate Account • Step 2 of 2"` lime badge, H1 `"Build your professional profile."`, `"Switch to Individual Registration"` → `/register` link).
  - 12-column grid (`lg:col-span-8` multi-section form + `lg:col-span-4` sticky Midnight Ink live profile preview):
    - **Section 01 — Basic Information:** `Full Name`, `Mobile Number`, `Email Address` with interactive `"Send Email OTP"` / `"Verify OTP"` demo flow and status pill.
    - **Section 02 — Professional Information:** `Professional Category` (`Licensed Lawyer / Advocate`), `Bar Council Enrollment Number`, `Area of Practice`, `State`, `City`.
    - **Section 03 — Account Security:** `Password` & `Confirm Password` (with visibility toggles), Terms & Privacy checkbox (`/terms`, `/privacy`), `"Create Professional Account"` submit button, and `"Back"` (`/register`) link.
    - **Right Sticky Sidebar:** Midnight Ink `Live Profile Preview` updating in real time with name, Bar enrollment, practice area, and location, plus `Professional Verification` info box.
- **Color Usage & Typography:** `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
- **Validation & Interactions:** Validates name, mobile, email, Bar Council enrollment number, 8+ char password, password match, and terms acceptance; displays frontend demo notice on valid submission.
- **Responsive Behaviour:** 8+4 split on `lg+`, single-column stack on tablet/mobile.
