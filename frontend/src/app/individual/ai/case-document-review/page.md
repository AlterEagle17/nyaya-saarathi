# Case document review specification

- **Purpose / users:** Let an individual inspect AI-structured facts before choosing whether to share them.
- **Route:** `/individual/ai/case-document-review`; protected review step.
- **Block order:** Document identity/status; fact classification key; missing-information notice; parties, chronology, issues, relief; approval consent.
- **Interactions:** Review facts, acknowledge review, approve or return to editing, then continue to advocate discovery.
- **States:** Pending review, validation error, approved/locked, revision required, and API failure.
- **Responsive / accessibility:** Sections stack and remain readable; fact classifications use text and color; approval checkbox is labelled.
- **Components / data:** PageHeader, StatusBadge, Button, case-document service.
- **Safety:** Do not imply AI-verified facts or legal merits; preserve provenance and uncertainty labels.
