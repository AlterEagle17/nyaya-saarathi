# Individual Dashboard Specification

- **Route:** `/individual/dashboard` (`frontend/src/app/individual/dashboard/page.tsx`)
- **Shared Layout:** Wrapped by `src/app/individual/layout.tsx` → `IndividualLayout` → `PortalShell` + `IndividualSidebar`.

## 1. Purpose
Provide a calm, practical legal assistance workspace focused on pending actions, recent legal requests, recent activity, and unread notifications without generic KPI card clutter.

## 2. Content Hierarchy
1. **Concise Welcome Header:** Greeting (`Good morning, Aarav`), `Illustrative Sample Data` indicator, and a single primary CTA (`New Legal Request` → `/individual/ai/assistant`).
2. **Needs Your Attention:** Compact 2-item strip surfacing actionable items (`Draft Ready for Approval` → `/individual/ai/final-approval`, `Unread Advocate Message` → `/individual/messages`).
3. **Recent Legal Requests (Main Focus):** Desktop table (`Request ID`, `Case Name`, `Submitted Date`, `Status`, `Selected Advocate`, `Action`) and mobile stacked rows, with `View All Requests` link (`/individual/requests`).
4. **Recent Activity & Notifications Summary:** Two-column hairline-divided lists (`divide-y divide-ink/10`) linking to `/individual/documents`, `/individual/ai/proof-analysis`, `/individual/ai/final-approval`, and `/individual/notifications`.

## 3. Preserved Behavior & Future Integration
- Preserves shared header notification/profile dropdowns and logout confirmation in `PortalShell`.
- Live Supabase queries remain pending; current data is clearly marked as illustrative sample data.
