# Advocate settings specification

- **Purpose / users:** Manage advocate account details, notification preferences, sign-out, and account actions.
- **Route:** `/advocate/settings`; advocate portal.
- **Block order:** Account/security; notification preferences; sign-out; destructive account section.
- **Interactions:** Save preferences, change password, sign out, and request account deletion with confirmation.
- **States:** Loading, saved, service error, and confirmed destructive action; no local-only action claims production success.
- **Responsive / accessibility:** Sections stack; controls are labelled; destructive action is visually distinct.
- **Components / data:** PageHeader, Button, ConfirmDialog; settings/Auth services.
- **Security:** Destructive changes require server-side identity verification.
