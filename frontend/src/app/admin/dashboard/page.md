# Admin dashboard specification

- **Purpose / users:** Give authorized platform administrators a summary of verification and operational queues.
- **Route:** `/admin/dashboard`; admin portal preview.
- **Block order:** Governance heading; verification/users/AI/audit metrics; priority actions; links to admin modules.
- **Interactions:** Open verification queue, user directory, AI monitoring, and audit log.
- **States:** Loading, zero-data, stale-data, and service error; all example counts are marked demo.
- **Responsive / accessibility:** Metrics and action cards reflow; headings and links are descriptive.
- **Components / data:** PageHeader, StatusBadge, admin overview services.
- **Security:** Admin routes require server-verified administrator authorization in production.
