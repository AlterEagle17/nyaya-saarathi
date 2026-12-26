# Individual User Dashboard Specification

## 1. Page Purpose
Provide authenticated Individual Users with an overview of their legal assistance requests, pending advocate responses, unread messages, uploaded documents, recent notifications, and recent AI/document activity, along with direct entry points to the AI Legal Assistant.

## 2. Route
- **Route:** `/individual/dashboard`
- **File:** `frontend/src/app/individual/dashboard/page.tsx`
- **Stitch Reference:** `Nyaya Saarathi — 01 — Individual Dashboard` (`node_16348540111868012124`)

## 3. Layout Structure
- Wrapped by `frontend/src/app/individual/layout.tsx` → `IndividualLayout` → `PortalShell` + `IndividualSidebar` (shared sidebar, mobile navigation drawer, and global portal header).
- Page body uses the editorial Stitch design tokens: Ivory (`#F6F5F0`) background, Ink (`#17212B`) text/borders, Cobalt (`#315CFF`) primary actions/links, Lime (`#C8E6A0`) status highlights, `Manrope` display headings, and `Inter` body text.

## 4. Dashboard Sections
1. **Shared Top Bar (`PortalShell`):** Breadcrumb (`Individual Portal / <Page>`), `Frontend Demo UI` indicator, interactive notification popover with unread badge and "Mark all read" button, and profile dropdown (`My Profile`, `Settings`, `Logout` confirmation dialog).
2. **A. Welcome Section:**
   - `"Illustrative Sample Data"` indicator badge.
   - Greeting (`"Good morning, Aarav"` in demo mode) and short workspace description.
   - Primary CTA `"New Legal Request"` → `/individual/ai/assistant`.
   - Secondary CTA `"Ask AI Assistant"` → `/individual/ai/assistant`.
3. **B. Workspace Summary (4 Cards):**
   - `Active Legal Requests`: `3` (`1 draft, 1 under review, 1 active case`) → `/individual/requests`.
   - `Pending Advocate Responses`: `2` (`Awaiting Stage 1 review decision`) → `/individual/requests`.
   - `Unread Messages`: `2` (`From Adv. Meera Deshmukh`) → `/individual/messages`.
   - `Total Documents`: `8` (`3 case documents, 5 uploaded proofs`) → `/individual/documents`.
4. **C. Recent Legal Requests:**
   - Desktop table (`Request ID`, `Case Name`, `Submitted Date`, `Status`, `Selected Advocate`, `Action`) and mobile stacked cards.
   - Three sample records (`REQ-2026-0155`, `REQ-2026-0148`, `REQ-2026-0142`) with `"View All Requests"` → `/individual/requests`.
5. **D. Recent Notifications:**
   - Three notification items synced with local read/unread state and `"View All"` → `/individual/notifications`.
6. **E. Recent Activity:**
   - Three activity items (`AI Proof Analysis completed`, `Uploaded Appliance_Warranty_Invoice.jpg`, `Approved Case Document v1`) with links to `/individual/ai/proof-analysis`, `/individual/documents`, and `/individual/ai/final-approval`.

## 5. UI Components
- Shared: `IndividualLayout` / `PortalShell` / `IndividualSidebar` / `ConfirmDialog` (via `individual/layout.tsx`), `next/link`, `lucide-react` icons.

## 6. Interactions
- Toggle notification dropdown and mark all notifications as read (updates badge count and unread indicators in both the dropdown and Recent Notifications card).
- Toggle profile dropdown and navigate to Profile or Settings, or open the Logout confirmation dialog.
- Responsive mobile navigation handled by the shared `PortalShell` drawer.

## 7. Navigation Destinations
- `/individual/dashboard`
- `/individual/ai/assistant`
- `/individual/ai/proof-analysis`
- `/individual/ai/final-approval`
- `/individual/documents`
- `/individual/requests`
- `/individual/messages`
- `/individual/notifications`
- `/individual/profile`
- `/individual/settings`

## 8. Mock Data Details
- All metrics, recent requests (`REQ-2026-0155`, `REQ-2026-0148`, `REQ-2026-0142`), notifications, and recent activity items are illustrative frontend demo data defined locally in `dashboard/page.tsx` and visibly labeled `"Illustrative Sample Data"`.

## 9. Future Backend Integration Requirements
- Fetch authenticated user profile (display name, email) from Supabase Auth / Database Service (`GET /api/v1/users/me`).
- Fetch live summary counts, legal requests (`GET /api/v1/requests`), notifications (`GET /api/v1/notifications`, `PATCH` mark-all-read), documents (`GET /api/v1/documents`), and unread message counts.
- Wire Logout confirmation to `supabase.auth.signOut()` and redirect to `/login`.
