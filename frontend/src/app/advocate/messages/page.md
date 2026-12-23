# Advocate conversations specification

- **Purpose / users:** Support authorized client communication and the separate Stage 2 case decision.
- **Route:** `/advocate/messages`; advocate portal.
- **Block order:** Page heading and stage context; conversation thread; message composer; Stage 2 decision panel.
- **Interactions:** Send non-empty messages, confirm conflict check, accept/reject case only when the workflow allows.
- **States:** Loading, empty, locked, send pending/error, decision pending, and demo-only local state.
- **Responsive / accessibility:** Chat and decision panel stack; messages identify sender/time; controls are labelled.
- **Components / data:** PageHeader, StatusBadge, Button, Input; conversation and case services.
- **Security:** Only participants may access the thread; enforce engagement status before case creation.
