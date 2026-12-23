# Individual document analysis specification

- **Purpose / users:** Provide a general, cautious summary of an individual's uploaded legal document.
- **Route:** `/individual/ai/document-analysis`; protected AI document flow.
- **Block order:** Upload area; selected file and analysis action; findings; document-specific question-and-answer panel.
- **Interactions:** Select a permitted file, validate type/size, request analysis, ask about the document, and open its viewer.
- **States:** No file, invalid file, uploading, analyzing, result, insufficient extraction, and service error; demo findings are labelled.
- **Responsive / accessibility:** Analysis and Q&A stack; upload works by keyboard as well as pointer; results have headings.
- **Components / data:** PageHeader, Button, Input, StatusBadge, document analysis service.
- **Security / safety:** Private document access; AI findings are advisory and must not be presented as legal advice.
