# Online PDF Viewer Specification (Editorial Redesign)

- **Source of Truth:** Stitch `screens/resource-pdf-viewer-redesign/OnlinePDFViewerRedesign.html` (`node_10918911943905784535`).
- **Route:** `/resources/viewer?doc=[id]` (`src/app/(public)/resources/viewer/page.tsx`).
- **Design System:** Four-colour editorial palette (`#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime) with `Manrope` headings and `Inter` body text.
- **Features:** Reads `?doc=[id]` from URL; redirects/renders unavailable state when `?doc` is missing or invalid; previous/next page navigation (`1..pages`); zoom controls (`75%..150%`); search-within-preview input; loading preview toggle; `Download PDF` triggers real file download when `pdfPath` exists or navigates to `/resources/unavailable?doc=[id]` when missing; metadata sidebar with `Source`, `Last Updated`, `Unofficial reference copy` notice, and `Related Resources` linking to `/resources/[id]`.
