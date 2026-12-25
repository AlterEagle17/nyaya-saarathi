# PDF Unavailable Specification (Editorial Redesign)

- **Source of Truth:** Stitch `screens/resource-error-redesign/PDFUnavailableRedesign.html` (`node_4324067530160442867`).
- **Route:** `/resources/unavailable?doc=[id]` (`src/app/(public)/resources/unavailable/page.tsx`).
- **Design System:** Four-colour editorial palette (`#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime) with `Manrope` headings and `Inter` body text.
- **Features:** Displays clear `"PDF Document Temporarily Unavailable"` message (and document title when `?doc=[id]` resolves); `Retry Loading` → `/resources/viewer?doc=[id]` (or `/resources`); `View Resource Details` → `/resources/[id]` when a valid document ID is present; `Browse All Resources` → `/resources`.
