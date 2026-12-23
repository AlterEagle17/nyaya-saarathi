# Advocate AI document viewer specification

- **Purpose / users:** Review an authorized case document alongside extracted observations.
- **Route:** `/advocate/ai/document-viewer`; advocate full-width viewer.
- **Block order:** Compact header; summary and observation; bounded page/zoom/search controls; document preview; grounded question input.
- **Interactions:** Navigate pages, zoom, search extracted text, ask a question, return to analysis, and download only an available file.
- **States:** Loading, inaccessible/missing document, no search match, AI failure, and sample preview.
- **Responsive / accessibility:** Panes stack on mobile; icon controls have names; document content remains readable.
- **Components / data:** Button, Input, StatusBadge; private document viewer and AI service.
- **Safety:** Preserve page/section provenance; verify all legal observations independently.
