# Resource search specification

- **Purpose / users:** Search and refine the public legal-resource catalogue.
- **Route:** `/resources/search`; public search results page.
- **Block order:** Back link and clear action; search and filters; result count; result cards or empty state.
- **Filters:** Query, category, document type, and an honest deterministic sort option.
- **Interactions:** Initialize from URL parameters, update results immediately, clear all filters, and open a resource.
- **States:** No-match state with a recovery action; no artificial preview toggle in normal user flow.
- **Responsive / accessibility:** Filters stack on mobile; controls are labelled; result count is announced.
- **Components / data:** Shared resource filtering logic, Select, Input, Badge, EmptyState.
- **Dependencies:** `/resources`, `/resources/[id]`, `/resources/viewer`; sample catalogue only until backed by a service.
