# Legal Request Details Specification (Page 14)

## 1. Page Purpose
Display full details for a single legal assistance request including Stage 1 review progress, shared documents and proofs, chronological timeline, and selected advocate actions.

## 2. Route
- **Route:** `/individual/requests/[requestId]`
- **File:** `frontend/src/app/individual/requests/[requestId]/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 14 — Legal Request Details` (`node_6058402611568361602`, `14-request-details.html`)

## 4. Main Sections
1. **Back Navigation & Request Header:** Request ID, status badge, case title, submission date, and `"Respond to Advocate"` CTA.
2. **Stage 1 Advocate Review Status:** 6-step horizontal status strip and pending action callout.
3. **Shared Case Document & Proofs:** Links to Case Document Viewer and Proofs Viewer.
4. **Timeline of Events:** Chronological list of request updates.
5. **Selected Advocate Sidebar:** Advocate summary with links to Messages and Advocate Profile.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts`.
- Icons: `lucide-react` (`ArrowLeft`, `Reply`).

## 6. Interactions
- Open related message conversation, shared document, proof viewer, or advocate profile.

## 7. Navigation Destinations
- `/individual/requests`
- `/individual/messages/[conversationId]`
- `/individual/documents/[folderId]/document/[docId]`
- `/individual/documents/[folderId]/proof/[proofId]`
- `/individual/find-advocate/[advocateId]`

## 8. State and Data Requirements
- Resolves `requestId` from route params against `loadLegalRequests()`.

## 9. Mock Data Limitations
- Request timelines and advocate details are illustrative demo records.

## 10. Future Backend Integration Requirements
- Fetch request details and timeline events from `backend/database_service` (`GET /api/v1/requests/:id`).
