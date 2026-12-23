# Individual analyzed-document viewer specification

- **Purpose / users:** View an authorized document beside its analysis and ask document-grounded questions.
- **Route:** `/individual/ai/document-viewer`; protected full-width viewer.
- **Block order:** Compact header; document summary and AI observation; bounded page/zoom/search controls; document preview; Q&A.
- **Interactions:** Navigate pages, change zoom within limits, search available text, ask a question, return to analysis, download only if available.
- **States:** Loading, unavailable document, search no-match, AI error, and sample preview; no fake download confirmation.
- **Responsive / accessibility:** Split panes stack on small screens; labelled icon controls; document text stays readable.
- **Components / data:** Button, Input, StatusBadge, secured document viewer and AI service.
- **Security / safety:** Verify access before loading; keep document content private; cite source pages where possible.
