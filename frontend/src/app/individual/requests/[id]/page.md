# Individual request details specification

- **Purpose / users:** Show the status, timeline, advocate, and documents for one individual request.
- **Route:** `/individual/requests/[id]`; protected dynamic route.
- **Block order:** Request identity/status and actions; chronological workflow; approved document; case documents; assigned advocate.
- **Interactions:** Open authorized messages, document review, related documents, and case actions.
- **States:** Loading, not found/not authorized, request stage variations, and service error; do not show unrelated hard-coded details for unknown IDs.
- **Responsive / accessibility:** Timeline cards reflow; status is textual; actions have descriptive labels.
- **Components / data:** PageHeader, StatusBadge, request and case services.
- **Security:** Only the request owner and permitted participants may see details or files.
