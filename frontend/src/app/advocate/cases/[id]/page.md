# Advocate case workspace specification

- **Purpose / users:** Manage an accepted case's overview, timeline, documents, evidence, tasks, hearings, and messages.
- **Route:** `/advocate/cases/[id]`; dynamic protected case workspace.
- **Block order:** Case heading/actions; workspace tabs; tab-specific overview, timeline, documents, evidence, tasks, hearings, and messages.
- **Interactions:** Switch tabs; review evidence; open AI research and authorized messages; update case records where allowed.
- **States:** Loading, not found/not authorized, empty sections, pending decision, and API errors.
- **Responsive / accessibility:** Tab order and selected state accessible; data panels reflow; no reliance on color alone.
- **Components / data:** PageHeader, Tabs, StatusBadge, Button; case/document/message services.
- **Security:** Verify advocate assignment and participant permissions for all case content and documents.
