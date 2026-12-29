# AI Legal Assistant — Choose Case Creation Method

- **Route:** `/individual/ai/assistant` (`frontend/src/app/individual/ai/assistant/page.tsx`)

## 1. Purpose
Entry point to the Individual Portal AI-assisted legal case preparation workflow, structured as a single-viewport two-column dashboard (65% case preparation / 35% recent conversations) with no page-level vertical or horizontal scrolling on desktop.

## 2. Two-Column Dashboard Layout
- **Left Section (65% width):** Displays **Custom Case** and **Predefined Case** side by side with equal width, equal height, and aligned bottom action buttons:
  - **Option A — Custom Case:** Free-form intake for describing a legal issue in plain language with custom dates, parties, and supporting documents.
  - **Option B — Predefined Case:** Guided questionnaire across 8 legal categories (`Payment and Financial Disputes`, `Employment Disputes`, `Consumer Complaints`, `Rental and Property Disputes`, `Online Fraud`, `Contract Disputes`, `Family Disputes`, `Other Legal Issues`).
  - Both methods create a persisted `AiConversation` entry in `ai-workflow-store.ts` and route to `/individual/ai/consultation?conv=<id>`.
- **Right Section (35% width) — Recent Conversations:**
  - Compact vertical list displaying only the latest 5 saved conversations with no internal scrollbar or nested scrolling.
  - Header includes the `Recent Conversations` title and a `Show All` link navigating to `/individual/ai/history` for all older and current conversations.
  - Each row is clickable to restore that exact conversation at its current workflow stage, displaying case title, case type (`Custom`, `Predefined`, or `Consultation`), and last updated timestamp.
