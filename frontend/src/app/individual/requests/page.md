# My Legal Requests Specification (Page 13)

## 1. Page Purpose
Allow Individual Users to search, filter, and track all submitted and draft legal assistance requests across lifecycle stages.

## 2. Route
- **Route:** `/individual/requests`
- **File:** `frontend/src/app/individual/requests/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 13 — My Legal Requests` (`node_9075283613628221539`, `13-my-legal-requests.html`)

## 4. Main Sections
1. **Search & Filter Bar:** Search input (`Request ID`, `Case Name`, `Advocate`), `"New Legal Request"` CTA (`/individual/ai/assistant`), and lifecycle status filter tabs.
2. **Requests Table / Mobile Cards:** Displays Request ID, Case Name, Submission Date, Current Status badge, Selected Advocate, Last Updated, and `"View Details"` link.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts` (`loadLegalRequests`).
- Icons: `lucide-react` (`Search`, `Plus`).

## 6. Interactions
- Filter requests by lifecycle tab and search query.
- Navigate to `/individual/requests/[requestId]` for full details.

## 7. Navigation Destinations
- `/individual/requests/[requestId]`
- `/individual/ai/assistant`

## 8. State and Data Requirements
- Reads `PortalLegalRequest[]` from `localStorage` (`ns_portal_requests_v1`) with `DEFAULT_LEGAL_REQUESTS` fallback.

## 9. Mock Data Limitations
- Requests are illustrative frontend demo records; live status updates require backend integration.

## 10. Future Backend Integration Requirements
- Fetch user's legal requests from `backend/database_service` (`GET /api/v1/requests`).
