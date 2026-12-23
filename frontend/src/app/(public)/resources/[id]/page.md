# Resource details specification

- **Purpose / users:** Present a single resource's metadata and official-source notice.
- **Route:** `/resources/[id]`; public, dynamic resource page.
- **Block order:** Back link and breadcrumb; title/category; summary; source and dates; reference notice; viewer action; related resources.
- **Interactions:** Open the selected resource in the viewer; open related resources.
- **States:** Unknown resource IDs must resolve to a not-found state, not silently display another document.
- **Responsive / accessibility:** Metadata becomes a single-column definition list on mobile; descriptive links and ordered headings.
- **Components / data:** Resource catalogue lookup, Badge, shared public shell.
- **Dependencies:** `/resources`, `/resources/viewer`; legal material must be clearly labelled unofficial/sample where applicable.
