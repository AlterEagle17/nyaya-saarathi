# Advocate notifications specification

- **Purpose / users:** Review request, client-message, case, and schedule updates.
- **Route:** `/advocate/notifications`; advocate portal.
- **Block order:** Heading/mark-all-read; all/unread/read filters; notification list or empty state.
- **Interactions:** Filter, mark read, and open the related request, message, or case.
- **States:** Loading, empty, filtered-empty, pending/error; demo data and local actions are clearly labelled.
- **Responsive / accessibility:** Cards reflow; unread state is textual; actions are keyboard accessible.
- **Components / data:** Tabs, StatusBadge, EmptyState; notification service.
- **Dependencies:** Request, message, and case event integration.
