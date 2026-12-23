# Admin verification queue specification

- **Purpose / users:** Review advocate credential submissions and record a reasoned decision.
- **Route:** `/admin/verification-queue`; admin portal.
- **Block order:** Queue metrics; pending submissions list; selected applicant details; credential preview; rejection reason and actions; recent decisions.
- **Interactions:** Select a submission, securely preview files, approve, or reject with a required reason.
- **States:** Pending, approved, rejected, empty queue, loading, document unavailable, and API failure.
- **Responsive / accessibility:** Queue and detail panels stack; decision controls are explicit; dialog and errors are accessible.
- **Components / data:** PageHeader, StatusBadge, Button, Dialog, Textarea; verification/private-storage services.
- **Security:** Admin authorization and immutable decision audit must be enforced server-side.
