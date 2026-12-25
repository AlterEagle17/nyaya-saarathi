# Resource Detail Specification (Editorial Redesign)

- **Source of Truth:** Stitch `screens/resource-detail-redesign/ResourceDetailRedesign.html` (`node_13075938747780060451`).
- **Route:** `/resources/[id]` (`src/app/(public)/resources/[id]/page.tsx`).
- **Design System:** Four-colour editorial palette (`#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime) with `Manrope` headings and `Inter` body text.
- **Features:** Breadcrumb (`Resources` / `{category}` / `{title}`) + `Back to Resources`; category & PDF metadata badges; 3-column metadata grid (`Source / Reference`, `Publication Date`, `Last Updated`); unofficial educational reference notice; `View Online (PDF)` → `/resources/viewer?doc=[id]`; `Download PDF` (downloads real `pdfPath` or navigates to `/resources/unavailable?doc=[id]` when unavailable); `Preview Unavailable State` link; `Related Legal Resources` linking to `/resources/[relatedId]`.
