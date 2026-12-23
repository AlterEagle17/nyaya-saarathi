# Advocate cases list specification

- **Purpose / users:** List active matters formally accepted by the advocate.
- **Route:** `/advocate/cases`; advocate portal.
- **Block order:** Heading and Stage 2 rule; case cards; request-list action; empty state.
- **Interactions:** Open each case workspace or return to incoming requests.
- **States:** Loading, empty, populated, and service error; only accepted cases should be listed.
- **Responsive / accessibility:** Case cards stack; status and milestone are readable; actions have explicit names.
- **Components / data:** PageHeader, StatusBadge, case service.
- **Security:** Restrict each case to assigned advocate and authorized participants.
