# Legal Resources & Knowledge Centre Specification (Editorial Redesign)

- **Source of Truth:** Stitch `screens/resources-redesign/ResourcesRedesign.html` (`node_3349261635968587201`).
- **Route:** `/resources` (`src/app/(public)/resources/page.tsx`).
- **Design System:** Four-colour editorial palette (`#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime) with `Manrope` headings and `Inter` body text.
- **Sections:** Hero with search bar (`/resources/search?q=...`); Browse by Legal Category pills + `Advanced Search & Filters` link; Featured Legal Documents grid; Recently Added & Popular Resources two-column split; empty category state.
- **Card Actions:** Title links to `/resources/[id]` (Resource Detail); `View Document` links to `/resources/[id]`; `Download PDF` triggers download when `pdfPath` exists or navigates to `/resources/unavailable?doc=[id]` when the PDF file is unavailable.
