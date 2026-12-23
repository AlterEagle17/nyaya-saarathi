# Advocate availability specification

- **Purpose / users:** Maintain the advocate's weekly consultation availability.
- **Route:** `/advocate/availability`; advocate portal.
- **Block order:** Heading/save action; weekly day rows; saved/error feedback.
- **Interactions:** Enable/disable days, edit hours, validate time ranges, and save through the profile service.
- **States:** Loading, editing, validation error, saving, saved, and API failure; demo save must be labelled.
- **Responsive / accessibility:** Rows stack on mobile; checkboxes and hours fields have day-specific labels.
- **Components / data:** PageHeader, Input, Button; availability service.
- **Security:** Only the authenticated advocate can edit their own availability.
