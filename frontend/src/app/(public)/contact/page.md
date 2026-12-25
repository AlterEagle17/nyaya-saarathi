# Contact Us Page Specification — Nyaya Saarathi (Editorial Redesign)

> **Source of Truth:** Google Stitch Project `16160190394401725497` — Screen `node_5414904373161368712` (`ContactUsRedesign.html`, Editorial Redesign).

---

## 1. Page Purpose & Target Audience

- **Route:** `/contact` (`src/app/(public)/contact/page.tsx`, wrapped by `src/app/(public)/layout.tsx` → `PublicLayout`).
- **Purpose:** Provide a public inquiry form for general platform support and advocate onboarding questions, display official contact channel placeholders, and answer common pre-contact questions.
- **Target Audience:** Prospective individuals, advocates, and general visitors with non-confidential platform questions.

---

## 2. Design System & Typography

- **Four-Colour Palette:** Midnight Ink (`#17212B` / `ink`), Cobalt Blue (`#315CFF` / `cobalt`), Warm Ivory (`#F6F5F0` / `ivory`), Soft Lime (`#C8E6A0` / `lime`).
- **Typography:** `Manrope` (`font-display`) for headings and FAQ indices; `Inter` (`font-body`) for labels, inputs, descriptions, and channels.
- **Borders & Radii:** Crisp `rounded-sm` corners, thin `border-ink/15` / `border-ink/20` / `border-ink/25` rules; Midnight Ink panel (`bg-ink text-ivory`) for Contact Information.

---

## 3. Section Structure

1. **Section A — Contact Hero (`pt-14 pb-14 lg:pt-20 lg:pb-16 border-b border-ink/15`):**
   - Left (`lg:col-span-8`): Lime `"Contact Us"` label, H1 `"Get in Touch"`, description `"Have a question about Nyaya Saarathi, advocate onboarding, or platform support? Send us a message using the form below."`
   - Right (`lg:col-span-4`): `"Public Inquiry Desk"` (`border-l-2 border-cobalt pl-4`) note: `"For general platform support and onboarding questions. Sign in to submit confidential legal requests."`
2. **Section B — Contact Form and Contact Information (`py-14 lg:py-20 border-b border-ink/15`):**
   - **Left (`lg:col-span-7` — `Send Us a Message`):**
     - Header + confidential-document warning (`"Please share general platform inquiries here. Avoid including confidential case documents in this public form."`).
     - Local submission success banner (`role="status"`, `bg-lime/45 border-ink/20`, `CheckCircle2` icon): `"Thank you for your inquiry. This form preview has recorded your message locally."`
     - Required fields with exact placeholders:
       - `Name` (`Your full name`)
       - `Email` (`you@example.com`)
       - `Subject` (`How can we help?`)
       - `Message` (`Write your message here...`)
     - `"Submit Message"` button (`bg-cobalt text-ivory hover:bg-ink rounded-sm`).
   - **Right (`lg:col-span-5` — `Contact Information` Midnight Ink panel):**
     - `"Platform Channels"` lime eyebrow + `"Contact Information"` H2.
     - Three rows with `bg-ivory/10 border-ivory/15 text-lime` icon boxes:
       1. `Email` (`Mail` icon) — `[Official Support Email Placeholder]`
       2. `Phone` (`Phone` icon) — `[Official Phone Number Placeholder]`
       3. `Location` (`MapPin` icon) — `[Registered Office Address Placeholder, India]`
3. **Section C — Frequently Asked Contact Questions (`py-16 lg:py-24`):**
   - `"Common Questions"` eyebrow, H2 `"Frequently Asked Contact Questions"`, subtitle `"Quick answers before you reach out."`
   - 3-column desktop grid (`grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8`) with numbered `01`–`03` editorial panels (`HelpCircle` icon):
     1. `Can I ask for formal legal advice here?`
     2. `How do advocates join Nyaya Saarathi?`
     3. `Where can I read general legal guides?`

---

## 4. Form Validation & Interactions

- All four fields (`Name`, `Email`, `Subject`, `Message`) are required; `Email` also validates email format.
- Uses React state and `useRef` (no direct DOM manipulation) to:
  - Validate all fields on submit (`noValidate` on `<form>` for custom accessible feedback).
  - Display individual field error messages (`Please enter your full name.`, `Please enter a valid email address.`, `Please enter a subject for your inquiry.`, `Please write a message before submitting.`).
  - Apply invalid-field styling (`border-cobalt ring-1 ring-cobalt`) and `aria-invalid="true"`.
  - Focus the first invalid field when submission fails.
  - Clear a field's error state as soon as it becomes valid on change.
  - Record valid submissions locally in browser state, display the `role="status"` success banner, and reset all fields.

---

## 5. Shared Components, Responsive Behaviour & Accessibility

- **Shared Components Reused:** `PublicLayout`, `PublicNavbar` (`Contact Us` active), `PublicFooter`, `GuestAiChatbot`.
- **Responsive:** Verified at `1440px`, `1024px`, `768px`, and `375px` — hero, form/contact split, and 3-column FAQ stack cleanly on mobile with full-width inputs and zero horizontal overflow.
- **Accessibility:** Explicit `<label htmlFor>`, `aria-describedby` linking inputs to error messages, `aria-invalid`, `role="status"` success announcement, and `focus-visible:ring-2 focus-visible:ring-cobalt` focus rings.
