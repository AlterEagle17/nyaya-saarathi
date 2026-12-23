# Advocate public profile specification

- **Purpose / users:** Let advocates maintain the public practice details visible after verification.
- **Route:** `/advocate/profile`; advocate portal.
- **Block order:** Profile completeness/status; edit form; public preview dialog.
- **Fields:** Practice areas, experience, languages, location, and biography; exclude private enrollment or account credentials.
- **Interactions:** Edit, validate, save/cancel, and preview the public profile.
- **States:** Read-only, editing, saved, validation error, pending verification, and service failure.
- **Responsive / accessibility:** Form stacks on mobile; labels, status, and dialog controls are accessible.
- **Components / data:** PageHeader, StatusBadge, Input, Textarea, Button, Dialog; advocate profile service.
- **Security:** Public visibility is controlled by verification and approved-field policy.
