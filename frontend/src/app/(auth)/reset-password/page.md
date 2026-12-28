# Reset Password Page Specification — Nyaya Saarathi (Split Concept)

- **Purpose:** Allow users to set and confirm a new password with live strength and requirement feedback.
- **Google Stitch Design Reference:** `screens/reset-password-redesign/ResetPasswordRedesign.html` (`node_8121138356980483772`).
- **Route:** `/reset-password` (`src/app/(auth)/reset-password/page.tsx`).
- **Viewport & No-Page-Scroll Requirement:**
  - Fits cleanly within desktop (`1440×900`) and laptop (`1024×768`) viewports without vertical or horizontal page scrolling (`scrollHeight <= innerHeight`) using compact header and form spacing.
- **Layout Structure & Section Arrangement:**
  - Centered `max-w-lg` security-focused editorial card (`border border-ink/15 rounded-sm bg-ivory overflow-hidden`):
  - **Default Form State:**
    - Top Midnight Ink security header band (`bg-ink text-ivory`) with lime icon box, H1 `"Create a new password."`, and subtitle.
    - Form area with `New Password` (with visibility toggle), 3-segment live strength indicator (`Not entered` / `Weak` / `Fair` / `Strong`), 4-item requirement checklist (`At least 8 characters`, `Upper & lowercase`, `Number or symbol`, `Passwords match`), `Confirm New Password` (with visibility toggle), `"Reset Password"` cobalt button, and `"Return to Login"` (`/get-started/login`).
  - **Success State (`role="status"`):** Lime check icon box, H1 `"Password updated."`, confirmation message, and `"Continue to Login"` (`/get-started/login`) button.
- **Color Usage & Typography:** `#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime; `Manrope` headings, `Inter` body.
- **Validation & Interactions:** Live evaluation of all 4 password requirements and strength bars; prevents submission until length >= 8 and passwords match.
