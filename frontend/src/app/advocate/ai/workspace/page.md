# AI Legal Workspace

- **Stitch Screen:** 17 — AI Legal Workspace (`node_227252250651175504`)
- **Reference HTML:** `frontend/stitch-reference/advocate-portal/17-ai-legal-workspace.html`
- **Route:** `/advocate/ai/workspace`

## 1. Purpose
Provide an independent, general-purpose Indian legal research and drafting workspace for advocates — strictly separate from the case-scoped **AI Case Assistant** inside `/advocate/cases/[caseId]`.

## 2. Main Responsibilities
- Clearly label the workspace as **General Practice Mode** (not tied to any client case).
- Offer quick research & drafting prompt chips (e.g., Section 138 NI Act Legal Notice, Consumer Protection Act 2019 Sec 35 comparison, RERA Sec 18 interest summary).
- Provide an interactive chat interface with demo AI responses clearly marked as illustrative demo output (not legal advice or live statutory database lookup).

## 3. UI Sections
1. Left 4-Column Research & Drafting Tools Aside (General Practice Mode badge + quick prompt chips).
2. Right 8-Column General AI Chat Panel (scrollable thread + prompt input form).

## 4. Components Required
- `AdvocateLayout` (shared)
- Lucide React icons (`Sparkles`, `Send`, `Scale`, `RotateCcw`)

## 5. User Interactions
- Click quick prompt chips or submit custom Indian legal research/drafting prompts.
- Clear/reset workspace session.

## 6. Data Required
- Local session chat state (optional `localStorage` persistence).

## 7. Navigation Connections
- Inbound: `AdvocateSidebar` (`AI Legal Workspace`), Dashboard quick action.
- Outbound: None.

## 8. Dependencies on Other Advocate Portal Features
- Intentionally decoupled from client case records; Case-specific AI remains inside `/advocate/cases/[caseId]`.

## 9. Responsive Behavior
- Desktop: 12-column grid (4 cols tools + 8 cols chat).
- Mobile/Tablet: Stacks tools above chat interface.

## 10. Implementation Status
Implemented Demo UI (illustrative demo AI responses; no live LLM backend connected).
