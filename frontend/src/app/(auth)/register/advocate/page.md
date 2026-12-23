# Advocate registration specification

- **Purpose / users:** Collect advocate account and professional profile details for later review.
- **Route:** `/register/advocate`; public form.
- **Block order:** Role/step context; personal contact details; professional enrollment and practice details; credentials notice; password; policy acknowledgement; submit.
- **Validation:** Required identity/contact fields; valid email and mobile; enrollment number; practice area and location; strong matching password; acknowledgement.
- **Interactions:** Password visibility and submission; OTP controls must be labelled preview-only until a verification service exists.
- **States:** Field errors, pending, service failure, submitted-for-verification only when actually stored; demo mode reports local validation only.
- **Responsive / accessibility:** Group related fields with headings; stack fields on mobile; labels, error announcements, keyboard controls.
- **Components / data:** Input, Select, Button, credential-status notice, Auth service.
- **Security:** Do not imply Bar Council approval at registration; actual document verification is a separate admin-reviewed process.
