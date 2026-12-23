# Individual dashboard specification

- **Purpose / users:** Give an individual a clear overview of intake, requests, cases, messages, documents, and next actions.
- **Route:** `/individual/dashboard`; individual portal.
- **Block order:** Greeting/actions; urgent next step; summary metrics; intake journey; request table; recent notifications and documents.
- **Interactions:** Continue intake, review a draft, open requests/documents/notifications, and navigate to account actions.
- **States:** Populated, new-account empty, and loading/error states when connected to APIs; sample content must be visibly demo data.
- **Responsive / accessibility:** Metric cards reflow; wide tables scroll accessibly; semantic headings and descriptive action links.
- **Components / data:** PageHeader, StatusBadge, individual request/document/notification services.
- **Dependencies:** Individual role session; requests, AI intake, documents, and notification services.
