# Advocate Profile Specification (Page 16)

## 1. Page Purpose
Display a sample advocate's detailed professional introduction, practice areas, languages, and Stage 1 consultation information.

## 2. Route
- **Route:** `/individual/find-advocate/[advocateId]`
- **File:** `frontend/src/app/individual/find-advocate/[advocateId]/page.tsx`

## 3. Stitch Reference
- **Screen:** `Nyaya Saarathi — 16 — Advocate Profile` (`node_12193052822658490792`, `16-advocate-profile.html`)

## 4. Main Sections
1. **Back Navigation:** Returns to `/individual/find-advocate`.
2. **Profile Header:** Initials badge, advocate name, `"Sample Profile (Demo)"` badge, experience, location, languages, and `"Select Advocate & Share"` CTA.
3. **Professional Introduction & Practice Areas:** Detailed bio and practice area tags.
4. **Consultation Information Sidebar:** Stage 1 review workflow, consultation modes, and typical response time.

## 5. Components
- Shared: `IndividualLayout` → `PortalShell` + `IndividualSidebar`, `portal-store.ts` (`DEMO_ADVOCATES`).
- Icons: `lucide-react` (`ArrowLeft`, `Info`).

## 6. Interactions
- Return to advocate discovery or click `"Select Advocate & Share"` to proceed with sharing a Case Document.

## 7. Navigation Destinations
- `/individual/find-advocate`

## 8. State and Data Requirements
- Resolves `advocateId` from route params against `DEMO_ADVOCATES`.

## 9. Mock Data Limitations
- Displays illustrative sample advocate data; credentials are not verified.

## 10. Future Backend Integration Requirements
- Load verified advocate profile details from `backend/database_service` (`GET /api/v1/advocates/:id`).
