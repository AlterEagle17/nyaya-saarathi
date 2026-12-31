# Messages Inbox

- **Route:** `/advocate/messages`

## 1. Purpose
Provide advocates with a complete two-column legal messaging workspace separated into Stage 1 (Pre-Engagement) and Stage 2 (Active Cases).

## 2. Layout & Sections
1. **Unified Primary Ink Sticky Header (`#17212B`):**
   - **Row 1:** `Messages Inbox` title, subtitle (*"Manage client conversations across both engagement stages."*), and right-aligned search input.
   - **Row 2:** Integrated **Stage 1: Pre-Engagement** and **Stage 2: Active Cases** filter tabs with live count badges and Cobalt Blue (`#315CFF`) active state.
2. **Full-Workspace Two-Panel Messaging Layout (`~32% / remaining` on desktop):**
   - **Left Panel (`32%` desktop, `36%` tablet — Conversations):** Independently scrollable list with `Conversations` header and count, circular client avatar initials, client name, stage badge, Case/Request ID, subject, 2-line latest message preview, right-aligned timestamp, unread indicator, and Cobalt Blue left highlight on the selected row.
   - **Right Panel (Remaining Width — Full Conversation Interface):**
     - **Fixed Conversation Header:** Client avatar & name, stage status badge, Request/Case ID, legal category, subject, conversation status indicator, and contextual action (**Proceed to Case Review →** opening the in-message right-side Case Review drawer for Stage 1, or **Case Workspace →** to `/advocate/cases/[caseId]` for Stage 2).
    - **In-Message Case Review Drawer (`CaseReviewPanel`):** Right-side slide-over drawer inside Messages displaying case title, client details, confirmed overview, client-approved document preview, supporting evidence previews, conflict-of-interest confirmation, **Accept Case** (with `ConfirmDialog`, transitioning the conversation to Stage 2, closing the drawer, and keeping the conversation open), and **Reject Case** (with optional rejection reason `Dialog` without creating an Active Case).
    - **File-Type-Based Viewers (`FilePreviewModal`):** Opens above the Case Review drawer (`z-50`) using file extension / MIME detection: PDF Viewer (multi-page controls, zoom, fit-to-width, download), Image Viewer (`JPG`/`JPEG`/`PNG`/`WEBP` with zoom, fit-to-screen, dimensions, full-resolution/download), DOC/DOCX download fallback, and clearly labeled demo placeholder when no real file URL is attached. Closing the viewer returns to the Case Review drawer with its scroll position and state preserved.
     - **Scrollable Full Message History (`sidebar-scroll-container`):** Independently scrollable chronological message list with advocate messages right-aligned in Primary Ink (`#17212B`), client messages left-aligned in white, sender name, timestamp, and attachment chips (filename, file type, and attachment icon).
     - **Anchored Message Composer:** Message input, optional local demo file attachment trigger (`Paperclip`), **Send** button, and clear demo persistence notice (`localStorage` via `saveAdvocateThreads`).

## 3. Responsive Behavior
- Desktop/Tablet: Full-workspace side-by-side two-panel layout (`md:h-[calc(100dvh-4rem)]`, `md:grid-cols-[36%_1fr] lg:grid-cols-[32%_1fr]`), keeping both conversation list and message history independently scrollable.
- Mobile: Displays the conversation list first and opens the selected conversation full-screen with a **Back to Conversations** button.

## 4. Data & Persistence
- Reads and updates `AdvocateMessageThread[]` from `src/features/advocate/portal-store.ts` (`loadAdvocateThreads`, `saveAdvocateThreads`), reconciling every formally accepted `Active` case from `loadAdvocateCases` so each active case has a single corresponding `Stage 2 Active Case` conversation without duplicating threads or moving pending/rejected Stage 1 requests.
- Supports deep-linking via `?conversationId=` and `?caseId=` query parameters (e.g. from Case Workspace **Message Client**), automatically selecting the matching conversation and stage tab or showing a clear empty message if no match exists.
