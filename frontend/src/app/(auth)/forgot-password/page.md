# Forgot password specification

- **Purpose / users:** Let an account holder request a password-recovery email.
- **Route:** `/forgot-password`; public recovery form.
- **Block order:** Explanation; email field; submit; login return link.
- **Interactions:** Validate email and request a reset through configured Auth service.
- **States:** Pending, generic confirmation that avoids account enumeration, delivery failure, and demo-only preview when no Auth service exists.
- **Responsive / accessibility:** Centered form; associated email label; error and status announcements.
- **Components / data:** Input, Button, Mail status icon, Supabase Auth recovery API when configured.
- **Security:** Never reveal whether an email address belongs to an account.
