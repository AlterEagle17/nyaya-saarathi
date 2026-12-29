# AI Legal Consultation & Guided Intake

- **Route:** `/individual/ai/consultation` (`frontend/src/app/individual/ai/consultation/page.tsx`)
- **Components:** `GuidedIntakePanel` (`src/features/individual/GuidedIntakePanel.tsx`), `PREDEFINED_CATEGORIES` (`src/features/individual/predefined-questionnaires.ts`), `AiWorkflowStepper`.

## 1. Purpose
Full-width consultation workspace hosting the 4-step workflow navigation (`AiWorkflowStepper`) and the active intake experience:
- **Custom Case Intake (`intakeMode === "custom"`):** Case title, legal category, incident description, key date, parties involved, requested resolution, document attachment, and local draft saving.
- **Predefined Guided Questionnaire (`intakeMode === "predefined"`):** Category-specific step-by-step questions (`yes_no`, `single`, `multi`, `amount`, `date`, `text`) with progress bar, validation, `Previous`/`Next`, `Review Answers`, and local progress saving.
- **Legacy Consultation Chat:** Preserved for existing chat-based conversations (`conv-1`, `conv-2`, `conv-3`).

Saved cases remain accessible from `/individual/ai/assistant` (**Recent Cases**) and converge into `/individual/ai/proof-upload?conv=<id>`.
