# Resource Search Results Specification (Editorial Redesign)

- **Source of Truth:** Stitch `screens/resource-search-redesign/ResourceSearchResultsRedesign.html` (`node_10109583228246826859`).
- **Route:** `/resources/search` (`src/app/(public)/resources/search/page.tsx`).
- **Design System:** Four-colour editorial palette (`#17212B` Ink, `#315CFF` Cobalt, `#F6F5F0` Ivory, `#C8E6A0` Lime) with `Manrope` headings and `Inter` body text.
- **Features:** Search by title/keywords/category/summary; filter by category and document type; sort by `newest` or `title`; URL query parameter sync (`?q=...&category=...&type=...&sort=...`) so searches survive refresh and sharing; calculated result count (`Showing N matching resources`); `Clear all filters` and empty-state `Clear Filters` recovery.
- **Result Actions:** Title and `Details` link to `/resources/[id]`; `View Online` links to `/resources/viewer?doc=[id]`.
