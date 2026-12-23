# Individual document vault specification

- **Purpose / users:** Organize documents the individual owns or is authorized to access.
- **Route:** `/individual/documents`; protected individual route.
- **Block order:** Heading and upload/intake action; category tabs; document cards; empty state.
- **Interactions:** Filter by document category; open the related request/review/viewer; upload through a secure supported flow.
- **States:** Loading, empty category, upload pending/success/error, and unavailable file; sample documents are labelled demo.
- **Responsive / accessibility:** Cards reflow; tabs expose selection; filenames wrap safely; actions remain keyboard reachable.
- **Components / data:** Tabs, StatusBadge, document service, private storage.
- **Security:** Enforce owner/participant access; never expose private storage URLs publicly.
