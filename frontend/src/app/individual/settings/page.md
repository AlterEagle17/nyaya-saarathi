# Individual settings specification

- **Purpose / users:** Manage notification preferences, language, sessions, and account actions.
- **Route:** `/individual/settings`; protected individual route.
- **Block order:** Account/security; notification and language preferences; sessions/sign-out; destructive account section.
- **Interactions:** Save preferences; change password; sign out; request account deletion with explicit confirmation.
- **States:** Load/save/error; destructive action requires confirmation and must not claim deletion unless the service confirms it.
- **Responsive / accessibility:** Sections stack; controls have labels; destructive action is visually distinct and keyboard accessible.
- **Components / data:** PageHeader, Select, Button, ConfirmDialog, settings/Auth services.
- **Security:** Account deletion and session revocation require server-side authorization.
