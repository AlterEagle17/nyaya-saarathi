# Advocate incoming requests specification

- **Purpose / users:** Review requests and separate initial-conversation decisions from case acceptance.
- **Route:** `/advocate/incoming-requests`; advocate portal preview.
- **Block order:** Heading/stage explanation; status-group filters; request cards or empty state.
- **Interactions:** Filter status groups and open a request for review or its conversation.
- **States:** Loading, empty, no filter matches, and service error; do not imply sample requests are real.
- **Responsive / accessibility:** Cards stack; filter tabs expose current selection; status conveyed in text.
- **Components / data:** PageHeader, Tabs, StatusBadge, EmptyState; request service.
- **Security:** Only requests offered to the authenticated advocate are visible.
