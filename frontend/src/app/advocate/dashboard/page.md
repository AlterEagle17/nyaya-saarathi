# Advocate dashboard specification

- **Purpose / users:** Summarize advocate verification, new conversations, active cases, tasks, and schedule.
- **Route:** `/advocate/dashboard`; advocate portal preview.
- **Block order:** Heading and verification state; metrics; Stage 1 requests; Stage 2 cases; tasks and schedule.
- **Interactions:** Open requests, conversations, cases, AI workspace, availability, and verification.
- **States:** Pending verification, active, empty, loading, and service failure; metrics and sample records must be marked demo.
- **Responsive / accessibility:** Metric cards and panels reflow; statuses are textual; links describe the destination.
- **Components / data:** PageHeader, StatusBadge, advocate request/case services.
- **Security:** In production only the authenticated advocate may access assigned matters.
