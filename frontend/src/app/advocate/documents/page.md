# Advocate document vault specification

- **Purpose / users:** Organize client-approved documents, evidence, work product, and advocate credentials.
- **Route:** `/advocate/documents`; advocate portal.
- **Block order:** Heading; document-category tabs; document cards; empty state.
- **Interactions:** Filter categories and open the relevant case or verification workflow.
- **States:** Loading, empty category, unavailable file, and service error; sample records identified.
- **Responsive / accessibility:** Cards reflow, long filenames wrap, tabs and links are keyboard accessible.
- **Components / data:** Tabs, StatusBadge, advocate document service, private storage.
- **Security:** Keep client and credential files private; enforce case and role access on the server.
