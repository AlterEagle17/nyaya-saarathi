# Reset password specification

- **Purpose / users:** Allow a user with a valid recovery session to set a new password.
- **Route:** `/reset-password`; recovery-session form.
- **Block order:** Recovery instructions; new password; confirmation; submit; sign-in return after success.
- **Validation:** Enforce the configured password policy and matching confirmation.
- **Interactions:** Show/hide password; update only with a valid recovery token/session.
- **States:** Missing/expired token, validation errors, pending, service failure, and confirmed update; no success claim in demo mode.
- **Responsive / accessibility:** Centered form, labelled inputs, keyboard-operable visibility toggle, announced status/errors.
- **Components / data:** Input, Button, Supabase Auth password update when configured.
- **Security:** Recovery token validation is server/Auth-owned; never persist the password locally.
