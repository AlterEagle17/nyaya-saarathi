# Case Workspace (with Scoped AI Case Assistant)

- **Stitch Screens:** 08 — Case Workspace (`node_10784066411132903980`) & 11 — AI Case Assistant (`node_12947993407045202585`)
- **Reference HTMLs:**
  - `frontend/stitch-reference/advocate-portal/08-case-workspace.html`
  - `frontend/stitch-reference/advocate-portal/11-ai-case-assistant.html`
- **Route:** `/advocate/cases/[caseId]`

## 1. Purpose
Provide a unified Active Case Workspace where the advocate manages a formally accepted case, inspects documents and evidence, tracks tasks and hearings, communicates with the client, and uses the case-scoped **AI Case Assistant** (kept strictly separate from the independent AI Legal Workspace at `/advocate/ai/workspace`).

## 2. Main Responsibilities
- Display the Case Header Banner with status pill, Case ID, forum, client name, next hearing, and quick links to Case Document Viewer, Evidence Viewer, and Client Messages.
- Provide workspace tabs:
  - **Overview:** Client-approved Case Document summary, key figures, uploaded evidence checklist, and next tasks/hearings.
  - **Documents:** List of case documents opening `/advocate/cases/[caseId]/documents/[documentId]`.
  - **Evidence:** List of uploaded exhibits with verification status (`Verified`, `Pending Review`, `Flagged`) opening `/advocate/cases/[caseId]/evidence/[evidenceId]`.
  - **AI Case Assistant (Screen 11):** Scoped strictly to this case's documents and evidence, with loaded file context, quick prompt chips, and demo AI responses clearly marked as illustrative/demo.
  - **Tasks & Hearings:** Interactive task completion checkboxes, new task creation, and upcoming hearing schedule.

## 3. UI Sections
1. Back Link & Case Header Banner.
2. Workspace Tab Bar (`Overview`, `Documents`, `Evidence`, `AI Case Assistant`, `Tasks & Hearings`).
3. Tab Content Area (2-column Overview / Scoped AI Assistant split / Task & Hearing managers).

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`ArrowLeft`, `FileText`, `Paperclip`, `MessageSquare`, `Sparkles`, `CheckSquare`, `Calendar`, `Plus`, `Send`)

## 5. User Interactions
- Switch between workspace tabs.
- Toggle task completion or add a new case task (persisted in `localStorage`).
- Send prompts or click quick prompt chips in the scoped AI Case Assistant (demo responses grounded in case metadata).
- Navigate to Case Document Viewer, Evidence Viewer, or Client Messages.

## 6. Data Required
- `AdvocateCaseItem[]` from `src/features/advocate/portal-store.ts` (`loadAdvocateCases`, `saveAdvocateCases`).

## 7. Navigation Connections
- Inbound: `/advocate/cases`, `/advocate/requests/[requestId]`, `/advocate/messages/[conversationId]`, `/advocate/dashboard`.
- Outbound: `/advocate/cases/[caseId]/documents/[documentId]`, `/advocate/cases/[caseId]/evidence/[evidenceId]`, `/advocate/messages/[conversationId]`.

## 8. Dependencies on Other Advocate Portal Features
- Hosts Screen 11 (AI Case Assistant) inside the Case Workspace rather than as a separate top-level route.

## 9. Responsive Behavior
- Header action buttons wrap cleanly; workspace tabs scroll horizontally if needed on narrow viewports; 2-column layouts stack on mobile/tablet.

## 10. Implementation Status
Implemented Demo UI (`localStorage`-persisted case tasks; illustrative demo AI responses).
