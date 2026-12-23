# Advocate document analysis specification

- **Purpose / users:** Extract a cautious summary, clauses, statutory references, and gaps from an authorized document.
- **Route:** `/advocate/ai/document-analysis`; advocate AI workspace.
- **Block order:** Upload area; selected file and analysis action; findings; document Q&A panel.
- **Interactions:** Select and validate a document, request analysis, ask a grounded question, and open the viewer.
- **States:** No file, upload/analyzing, invalid file, insufficient extraction, result, and service failure; sample data labelled.
- **Responsive / accessibility:** Result and Q&A panels stack; upload has keyboard alternative; status is announced.
- **Components / data:** PageHeader, Button, Input, StatusBadge; private document and AI services.
- **Safety / security:** Authorized case/document access only; no fabricated legal citations; outputs require advocate verification.
