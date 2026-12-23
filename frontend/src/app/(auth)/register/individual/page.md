# Individual registration specification

- **Purpose / users:** Collect the minimum details needed to create an individual account.
- **Route:** `/register/individual`; public form.
- **Block order:** Step and role context; full name, email, mobile; password and confirmation; terms/privacy acknowledgement; submit and sign-in link.
- **Validation:** Required name; valid email; Indian mobile input; password requirements; matching confirmation; acknowledgement required.
- **Interactions:** Show/hide password; validate before submission; create account through configured Auth service.
- **States:** Field errors, submitting, verification-required, service error, and success; demo mode must not say an account was created.
- **Responsive / accessibility:** Single-column form on mobile; persistent labels, required semantics, error association, keyboard support.
- **Components / data:** Input, Button, password control, policy links, Supabase Auth integration when available.
- **Security:** Never include sensitive case details in registration.
