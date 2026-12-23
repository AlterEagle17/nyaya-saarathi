# Individual AI intake specification

- **Purpose / users:** Guide an individual through a structured intake and general legal-information conversation.
- **Route:** `/individual/ai/assistant`; protected individual AI workspace.
- **Block order:** Intake progress; conversation; message composer; evidence checklist; case-document review action.
- **Interactions:** Send a non-empty message, save a draft, attach supported evidence when storage is configured, and continue to review.
- **States:** Loading, unsupported/insufficient response, service error, draft saved, attachment error, and clearly labelled demo mode.
- **Responsive / accessibility:** Conversation and evidence panels stack on mobile; messages and controls have accessible names.
- **Components / data:** PageHeader, StatusBadge, Input, Button; AI and document services.
- **Safety:** General information only; no fabricated law/citations or claims of legal merit; protect sensitive inputs.
