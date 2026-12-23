# Admin audit log specification

- **Purpose / users:** Review security- and workflow-relevant platform events.
- **Route:** `/admin/audit-log`; admin portal.
- **Block order:** Heading and scope; searchable/filterable event list; event details as available.
- **Content:** Timestamp, actor, action, entity, and safe metadata; avoid exposing document contents or secrets.
- **Interactions:** Filter/search and inspect an event; no edit/delete controls for immutable audit records.
- **States:** Loading, empty, pagination end, and service error; sample rows labelled demo.
- **Responsive / accessibility:** Table scrolls; timestamp/event fields remain identifiable; headings scoped.
- **Components / data:** PageHeader, audit event service.
- **Security:** Admin-only; audit integrity and retention are backend responsibilities.
