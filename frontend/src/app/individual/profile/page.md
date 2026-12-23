# Individual profile specification

- **Purpose / users:** View and edit the individual's personal and address information.
- **Route:** `/individual/profile`; protected individual route.
- **Block order:** Profile summary; personal information; address information; edit/cancel/save actions.
- **Interactions:** Enter edit mode, validate fields, save, or cancel changes.
- **States:** Loading, read-only, editing, validation errors, saving, saved, and API failure.
- **Responsive / accessibility:** Form fields become one column on mobile; labels, required states, and status messages are accessible.
- **Components / data:** PageHeader, Input, Select, Button, profile service.
- **Security:** Show only the current user's information; email changes require verified Auth workflow.
