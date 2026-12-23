# Contact page specification

- **Purpose / users:** Collect general platform-support inquiries from visitors.
- **Route:** `/contact`; public form and FAQ page.
- **Block order:** Introduction; contact form; contact-channel status; frequently asked questions.
- **Fields:** Name, valid email, optional subject, required message; never request confidential case records here.
- **Interactions:** Validate input, show an explicit preview-only result when no dispatch service exists, and allow another message.
- **States:** Inline validation; submission pending/error when connected; preview-only acknowledgement without claiming a ticket or email was sent.
- **Responsive / accessibility:** Form and information columns stack on mobile; visible labels, required indicators, focus states, and status announcements.
- **Components / data:** Button, Input, Textarea, accessible status region; no invented support contacts.
- **Dependencies:** A real contact/ticket endpoint is not implemented.
