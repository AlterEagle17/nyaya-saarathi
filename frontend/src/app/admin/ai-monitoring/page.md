# Admin AI monitoring specification

- **Purpose / users:** Review aggregate AI reliability, safety, and policy-monitoring signals.
- **Route:** `/admin/ai-monitoring`; admin portal.
- **Block order:** Monitoring scope and disclaimer; aggregate metrics; recent guardrail events; safe event detail.
- **Interactions:** Filter supported event metadata and inspect an event without exposing private conversations unnecessarily.
- **States:** No telemetry, loading, stale data, flagged event, and service failure; sample metrics must say demo.
- **Responsive / accessibility:** Metric cards reflow; status is textual; event summaries have clear headings.
- **Components / data:** PageHeader, StatusBadge; AI monitoring service.
- **Safety / privacy:** Do not imply monitoring guarantees safe outputs; minimize personal data and restrict access.
