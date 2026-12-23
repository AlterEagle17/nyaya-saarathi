# About page specification

- **Purpose / users:** Explain the platform's mission, vision, and operating principles to all visitors.
- **Route:** `/about`; public information page.
- **Block order:** Page introduction; mission and vision; platform context; core values; closing links to services and contact.
- **Content:** Describe the goal of improving access to general legal information and advocate discovery in India; distinguish information from professional legal advice.
- **Interactions:** Anchor navigation to values; links to services and contact.
- **States:** Static content; do not imply that verification or privacy controls are operational unless implemented.
- **Responsive / accessibility:** Readable measure, stacked cards on mobile, ordered heading levels, meaningful links.
- **Components / data:** Public shell, shared spacing/color tokens, icon-led value cards.
- **Dependencies:** `/services`, `/contact`; legal policies must use their own routes, not the values section.
