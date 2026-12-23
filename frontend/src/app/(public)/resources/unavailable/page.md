# Resource unavailable specification

- **Purpose / users:** Explain when a requested resource file cannot be provided.
- **Route:** `/resources/unavailable`; public error/recovery page.
- **Block order:** Back navigation; concise unavailable message; retry when a valid resource is known; browse-library action.
- **Interactions:** Retry the requested resource or return to the catalogue.
- **States:** Preserve a valid resource ID when supplied; never imply that retry succeeded without loading a real file.
- **Responsive / accessibility:** Centered narrow card; clear heading; action labels describe destinations.
- **Components / data:** Shared public shell, Alert icon, resource lookup where available.
- **Dependencies:** Resource viewer and catalogue; actual file availability depends on storage integration.
