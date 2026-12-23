# Registration role selection specification

- **Purpose / users:** Route a new visitor to the correct account registration flow.
- **Route:** `/register`; public role-selection page.
- **Block order:** Step indicator; Individual and Advocate choices; account-specific continuation; sign-in link.
- **Interactions:** Role cards are keyboard accessible and continue to the corresponding registration route.
- **States:** One selected role at a time; no account is created on this page.
- **Responsive / accessibility:** Cards stack on mobile; use buttons or radio semantics rather than click-only containers; visible focus.
- **Components / data:** Role cards, account-type icons, Next Link.
- **Dependencies:** `/register/individual`, `/register/advocate`, `/login`.
