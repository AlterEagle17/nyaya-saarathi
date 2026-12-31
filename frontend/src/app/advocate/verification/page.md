# Professional Verification

- **Stitch Screen:** 02 — Professional Verification (`node_8941611202619057662`)
- **Route:** `/advocate/verification`

## 1. Purpose
Provide a clean, compact Professional Verification console where advocates can manage their personal details, Bar Council credentials, and supporting documents with persistent sticky tab navigation.

## 2. Page Structure
1. **Professional Verification Header:** Compact header with title (`Professional Verification`), subtitle (*"Manage your professional credentials and verification status."*), current application status badge, `Public Profile` link, and Demo Status View switcher (`Not Submitted`, `Under Review`, `Action Required`, `Verified`, `Rejected`).
2. **Sticky Tab Navigation (`position: sticky`, `top-16`):** Persistent navigation bar directly below the page header with **Personal Details**, **Professional Details**, **Documents**, and **Review & Submission** tabs, active indicator, and incomplete-section dots.
3. **Selected Tab Content:** Renders only the active tab below the sticky navigation:
   - **Personal Details:** Compact 2-column layout (Full Name, Email, Mobile, Date of Birth, Residential Address, Professional Photograph) with **Edit** mode when `not_submitted`.
   - **Professional Details:** Structured grid (State Bar Council, Enrolment Number, Enrolment Date, Bar Association, Place of Practice, Years of Experience, Specializations, Chamber Address, Professional Bio, Digital Signature) with **Edit** mode when `not_submitted` and targeted **Enrolment Number** editing when `action_required`.
   - **Documents:** Separated **Mandatory (4)** and **Optional & Applicable (2)** compact rows with Preview (`FilePreviewModal`), Download (real uploaded file only), and Upload/Replace/Remove (`ConfirmDialog`) when editing is allowed.
   - **Review & Submission:** Concise completion summary, Application Reference, Submission Date, **Edit Section** actions, accuracy declaration, and **Submit Verification** (`not_submitted`) or **Resubmit Corrections** (`action_required`), plus rejection guidance when `rejected`.

## 3. Components & Store
- Reuses `VerificationState` and `VerificationDocumentItem` from `src/features/advocate/portal-store.ts` (`loadVerificationState`, `saveVerificationState`).
- Reuses `ConfirmDialog`, `FilePreviewModal`, and `verification-hide-scrollbar` (invisible scrollbar with normal vertical scrolling).

## 4. Implementation Status
Implemented Demo UI (`localStorage`-persisted demo state; no live admin backend, Supabase schema change, or Bar Council API connected).
