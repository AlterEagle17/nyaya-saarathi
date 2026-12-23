# Advocate AI research workspace specification

- **Purpose / users:** Offer advocates a case-aware research and drafting interface.
- **Route:** `/advocate/ai/workspace`; advocate portal AI workspace.
- **Block order:** Page heading; case-context selector and prompt suggestions; research conversation; query composer; document-analysis link.
- **Interactions:** Select authorized context, submit a query, use suggestions, and open document analysis.
- **States:** Loading, no case access, insufficient sources, service error, and preview-only demo response.
- **Responsive / accessibility:** Context panel stacks above chat; prompts are buttons; messages have speaker attribution.
- **Components / data:** PageHeader, Select, Button, Input, StatusBadge; AI service.
- **Safety:** Verify citations and sources; never present generated drafts as authoritative or ready to file.
