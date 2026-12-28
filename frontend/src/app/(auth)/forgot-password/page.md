# Forgot Password Page Specification — Nyaya Saarathi (Split Concept)

- **Purpose:** Allow users to request a password reset link for their registered email address.
- **Google Stitch Design Reference:** `screens/forgot-password-redesign/ForgotPasswordRedesign.html` (`node_1909757953828622675`).
- **Route:** `/forgot-password` (`src/app/(auth)/forgot-password/page.tsx`).
- **Viewport & No-Page-Scroll Requirement:**
  - Fits cleanly within desktop (`1440×900`), laptop (`1024×768`), tablet (`768×1024`), and mobile (`375×812`) viewports without vertical or horizontal page scrolling.
- **Layout Structure & Section Arrangement:**
  - Centered `max-w-md` open recovery composition on Warm Ivory:
  - **Default Request State:** Lime mail icon box, H1 `"Forgot your password?"`, subtitle, `Registered Email Address` input, `"Send Reset Link"` cobalt submit button, and `"Back to Login"` (`/get-started/login`) link.
  - **Success State (`role="status"`):** Midnight Ink icon box with lime `MailCheck`, H1 `"Check your inbox."`, confirmation message echoing the entered email, `"Return to Login"` (`/get-started/login`), and `"Preview Reset Password Screen →"` (`/reset-password`).
- **Color Usage & Typography:** `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
- **Validation & Interactions:** Validates email format on submit, shows inline cobalt error if invalid, and transitions cleanly to the success state when valid.
