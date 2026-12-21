# Product Requirements Document (PRD) — Nyaya Saarathi

> **Status:** Foundation draft. Product features are not yet implemented.

## 1. Product Overview

**Nyaya Saarathi** is an Indian legal assistance platform connecting individuals with verified advocates, supported by structured request/case workflows and AI-assisted document and intake tools.

## 2. Problem Statement

Individuals seeking legal help in India struggle to locate trustworthy, Bar Council-verified advocates, organize legal documents, and manage communications in one secure place. Advocates receive unstructured inquiries and spend significant time manually triaging initial requests and scanning lengthy PDFs.

## 3. Target Users

- **Individuals:** Citizens and residents seeking legal guidance, document understanding, or verified representation.
- **Advocates:** Practicing legal professionals managing verification, availability, incoming requests, and active cases.
- **Administrators:** Platform operators overseeing user governance, advocate verification, audit logs, and AI monitoring.

## 4. Product Objectives

1. Connect individuals with verified advocates transparently and securely.
2. Require explicit admin-reviewed verification before advocates can accept client matters.
3. Separate Public, Individual, Advocate, and Admin experiences with strict access control.
4. Provide responsible, clearly disclaimed AI assistance for document review, classification, and preliminary guidance.

## 5. Core Features

- Public Website (overview, services, how it works, contact, legal resources).
- Role-based Authentication (`individual`, `advocate`, `admin`) via Supabase Auth.
- Legal Request intake, matching, and lifecycle management.
- Case Management and milestone tracking.
- Private Document Management (Supabase Storage).
- Real-time Messaging & Notifications (Supabase Realtime).
- AI Legal Assistant, classification, PDF/OCR document analysis, and case timelines.
- Admin Verification Queue, User Management, Audit Log, and AI Monitoring.

## 6. Functional Requirements

- Independent Next.js frontend, FastAPI AI Service, and FastAPI Database & Business API Service.
- Public registration must never grant `admin` privileges or auto-approve advocate verification.
- Private legal documents must be accessible only to authorized owners, assigned advocates, or authorized admins.
- AI outputs must carry informational disclaimers and cite retrieved source material where applicable.

## 7. Non-Functional Requirements

- **Security:** Least-privilege RBAC, Supabase RLS, server-only secrets, structured audit logging.
- **Maintainability:** Strict TypeScript, Pydantic validation, modular feature folders, independent service configs.
- **Accessibility & Responsiveness:** Mobile-first UI built with Tailwind CSS and shadcn/ui.
- **Observability:** Structured JSON logging and dedicated `/api/v1/health` endpoints across all three apps.

## 8. Product Limitations

- Informational AI tools do **not** replace advice from a licensed advocate.
- Current repository phase contains **only** scaffolding and foundation code — no live AI models, RAG pipelines, OCR engines, or production auth/database schemas are active.
