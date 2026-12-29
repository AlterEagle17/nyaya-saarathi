# Find an Advocate Specification (Page 15)

## 1. Page Purpose
Allow Individual Users to discover sample advocates by name, location, specialization, and experience, inspect their profiles, and submit a consent-based Stage 1 case sharing request.

## 2. Route
- **Route:** `/individual/find-advocate`
- **File:** `frontend/src/app/individual/find-advocate/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 15 — Find an Advocate` (`node_12682145097264461284`, `15-find-advocate.html`)

## 4. Main Sections
1. **Approved Case Document Selector / Missing Document Notice:** Dark Ink selector displaying approved Case IDs, titles, and `Approved` status (supports `?caseId=` and `?advocate=` query parameters). When no approved case document exists, displays `"You need to approve your Case Document before sending an advocate request."` with links to `/individual/ai/assistant` and `/individual/documents`, and blocks request submission.
2. **Search & Filters Bar:** Filter by name, location, specialization, and minimum experience.
3. **Advocate Cards Grid:** Sample advocate profiles clearly labeled `"Sample Profile (Demo)"` with `"View Profile"` and `"Select & Share Case"` actions.
4. **Share Consent Modal:** Explicit consent checkbox before creating a demo request and navigating to Request Details.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts`.
- Icons: `lucide-react` (`Search`, `Info`, `Bot`, `X`).

## 6. Interactions
- Filter advocate cards dynamically.
- Open Advocate Profile (`/individual/find-advocate/[advocateId]`).
- Open Share Consent Modal, confirm consent, and navigate to `/individual/requests/[requestId]`.

## 7. Navigation Destinations
- `/individual/find-advocate/[advocateId]`
- `/individual/requests/[requestId]`
- `/individual/ai/assistant`

## 8. State and Data Requirements
- Reads approved folders via `getApprovedCaseFolders()`, appends new demo requests via `saveLegalRequests()`, and links the created Request ID back to the source AI conversation via `linkRequestToConversation()`.

## 9. Mock Data Limitations
- Advocate profiles are illustrative demo entries (`Sample Profile (Demo)`); credentials are not verified and no real backend matching occurs.

## 10. Future Backend Integration Requirements
- Query verified advocate profiles from `backend/database_service` (`GET /api/v1/advocates`) and submit requests via `POST /api/v1/requests`.
