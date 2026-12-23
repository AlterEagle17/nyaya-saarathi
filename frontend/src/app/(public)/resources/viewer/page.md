# Public resource viewer specification

- **Purpose / users:** Provide an accessible browser preview for a public resource.
- **Route:** `/resources/viewer?doc={id}`; public document preview.
- **Block order:** Viewer header and resource title; document controls; document preview; resource metadata; related links.
- **Interactions:** Page navigation, zoom bounds, in-document search feedback, return to library, and download only when a file exists.
- **States:** Loading, unavailable, unknown ID, and preview-only sample content; do not report a download that did not occur.
- **Responsive / accessibility:** Controls wrap on narrow screens; icon buttons have accessible names; preview text remains readable when zoomed.
- **Components / data:** Resource lookup, Button, Input, LoadingState; use real PDF storage only after integration.
- **Dependencies:** Resource catalogue and future file-storage endpoint.
