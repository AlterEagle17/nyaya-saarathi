# Login page specification

- **Purpose / users:** Let returning individuals, advocates, and authorized admins start an authenticated session.
- **Route:** `/login`; public auth form.
- **Block order:** Welcome and purpose; email/password fields; remember option; recovery link; submit; registration link.
- **Interactions:** Validate email and required password; show/hide password; submit only through configured authentication.
- **States:** Field errors, pending, invalid credentials, network failure, and success redirect; in demo mode show a clearly labelled preview and do not claim a session was created.
- **Responsive / accessibility:** Narrow centered form; associated labels; keyboard-operable visibility control; announce errors.
- **Components / data:** Input, Button, password visibility icons, Supabase client when configured.
- **Security:** Never store or log passwords in client state beyond submission; role authorization must be server-verified.
