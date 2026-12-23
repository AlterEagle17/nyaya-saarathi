# Advocate professional verification specification

- **Purpose / users:** Let advocates submit and track professional credential review.
- **Route:** `/advocate/professional-verification`; advocate portal.
- **Block order:** Verification status; registration details; required documents; upload/submit action; document preview.
- **Interactions:** Upload supported credential files, preview securely, resubmit after rejection, and track admin feedback.
- **States:** Not submitted, pending, under review, approved, rejected, upload error, and service error.
- **Responsive / accessibility:** Document rows wrap; status uses text and icon; preview dialog is keyboard accessible.
- **Components / data:** PageHeader, StatusBadge, Button, Dialog; verification and private storage services.
- **Security:** Never expose credentials publicly; only server-authorized admins can approve status.
