# Individual notifications specification

- **Purpose / users:** Let an individual review request, case, and message updates.
- **Route:** `/individual/notifications`; protected individual route.
- **Block order:** Heading and mark-all-read action; all/unread/read filters; notification list or empty state.
- **Interactions:** Filter notifications, mark one/all read, and open the relevant request or conversation.
- **States:** Loading, empty, filtered-empty, action pending/error; local preview must not imply server persistence.
- **Responsive / accessibility:** Notification cards stack; unread state includes text, not color alone; actions are keyboard accessible.
- **Components / data:** Tabs, StatusBadge, EmptyState, notification service.
- **Dependencies:** Request, message, and notification event services.
