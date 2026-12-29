# AI Case Analysis & Verify / Refine

- **Route:** `/individual/ai/proof-analysis` (`frontend/src/app/individual/ai/proof-analysis/page.tsx`)

## 1. Purpose
Common AI Case Analysis & user-controlled **Verify and Refine** stage shared by both Custom Case and Predefined Case workflows.

## 2. Features (Illustrative Demo)
- **Extracted Facts Review:** Users can **Approve**, **Edit**, or **Reject** each extracted fact (`Matter Subject`, `Legal Category`, `Parties Involved`, `Requested Resolution`) and add missing details.
- **Chronological Timeline & Supporting Documents:** Displays synthesized timeline and attached proofs (with link back to `/individual/ai/proof-upload`).
- **Mandatory User Confirmation:** AI suggestions never become verified facts automatically; requires explicit user confirmation before navigating to `/individual/ai/document-draft?conv=<id>`.
