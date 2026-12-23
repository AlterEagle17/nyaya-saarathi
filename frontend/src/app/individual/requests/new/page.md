# New individual request specification

- **Purpose / users:** Prepare and confirm an assistance request to a selected advocate.
- **Route:** `/individual/requests/new`; protected individual flow.
- **Block order:** Request context; selected advocate; approved case-document summary; supporting documents; sharing consent; confirmation.
- **Validation:** Require an approved document and explicit sharing consent; validate any request fields before submission.
- **Interactions:** Change advocate, review the document, confirm consent, submit once, and open the resulting request.
- **States:** Missing prerequisites, validation errors, submitting, success, and API error; demo action must be identified as local-only.
- **Responsive / accessibility:** Sections stack on mobile; consent text is associated with its checkbox; action hierarchy is clear.
- **Components / data:** PageHeader, StatusBadge, Button, consent control; request/document services.
- **Security:** Share only user-selected files with an authorized advocate after explicit consent.
