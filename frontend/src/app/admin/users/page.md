# Admin users specification

- **Purpose / users:** Search and review user accounts and their roles/statuses.
- **Route:** `/admin/users`; admin portal.
- **Block order:** Page heading; search and role filter; user table; empty state.
- **Interactions:** Search by name/email and filter by role; administrative changes require explicit policy and confirmation.
- **States:** Loading, no users, no matches, and service error; current sample data is identified.
- **Responsive / accessibility:** Table scrolls on mobile; headers are scoped; filters have labels.
- **Components / data:** PageHeader, Input, Select, StatusBadge; admin user service.
- **Security:** Admin-only access; never grant admin roles through public registration.
