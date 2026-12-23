# Individual requests list specification

- **Purpose / users:** Let an individual find and track each legal request and active case.
- **Route:** `/individual/requests`; individual portal.
- **Block order:** Page heading and new-intake action; lifecycle filter; request table or empty state.
- **Interactions:** Filter by lifecycle stage; open request details; resume intake; create a new request.
- **States:** Loading, empty, filtered-empty, error, and populated; sample records are labelled demo.
- **Responsive / accessibility:** Table scrolls on small screens; filter has an accessible label; status is conveyed in text.
- **Components / data:** PageHeader, Select, StatusBadge, EmptyState; request service.
- **Dependencies:** `/individual/requests/[id]`, `/individual/requests/new`, AI intake.
