# Advocate request review specification

- **Purpose / users:** Inspect an individual request and record separate Stage 1 and Stage 2 decisions.
- **Route:** `/advocate/incoming-requests/[id]`; dynamic advocate review route.
- **Block order:** Request/document summary; evidence; Stage 1 conversation decision; Stage 2 case decision.
- **Interactions:** Accept/reject Stage 1; require rejection reason if policy requires it; unlock Stage 2 only after Stage 1; confirm final case engagement.
- **States:** Pending, accepted, rejected, locked, confirmation required, not found/not authorized, and API error.
- **Responsive / accessibility:** Decision cards stack; destructive/reject actions are distinct; errors announced.
- **Components / data:** PageHeader, StatusBadge, Button, Input; request service.
- **Security:** Decision transitions and request access are enforced server-side; demo transitions are identified as local.
