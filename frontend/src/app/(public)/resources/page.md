# Legal resources library specification

- **Purpose / users:** Let visitors browse sample public legal education materials.
- **Route:** `/resources`; public searchable library.
- **Block order:** Introduction and search; category filters; featured items; recent/popular groups; empty state; resource notice.
- **Content:** Show title, category, summary, source, update date, and document availability accurately.
- **Interactions:** Search and category selection; navigate to resource details, search results, or the viewer.
- **States:** Empty category and empty search results; indicate that catalogue entries and preview text are samples until real files are published.
- **Responsive / accessibility:** Cards reflow at mobile/tablet sizes; category controls expose selected state; search has a label.
- **Components / data:** `LegalResource` catalogue, Badge, Input, Button, resource cards.
- **Dependencies:** Search, detail, viewer, and unavailable routes; actual PDF storage is not connected.
