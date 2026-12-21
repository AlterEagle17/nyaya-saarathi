# Product Requirements Document (PRD) — Nyaya Saarathi

> **Status:** Draft foundation document created during repository initialization.

## 1. Project Overview

**Nyaya Saarathi** is a legal assistance platform designed to connect individuals in India with verified advocates, supported by structured case workflows and AI-assisted document and intake tools.

## 2. Problem Statement

Individuals seeking legal assistance in India often face:
- Difficulty discovering trustworthy, Bar Council-verified advocates suited to their matter and language.
- Fragmented communication and document exchange across informal channels.
- High friction in organizing legal documents, timelines, and preliminary questions before consulting an advocate.

Advocates face:
- Unstructured, incomplete client inquiries.
- Time-consuming initial review of long or scanned legal PDFs.
- Lack of a unified workspace for verification, availability, requests, and case communication.

## 3. Objectives

1. Provide a transparent, accessible pathway for individuals to submit legal requests and connect with verified advocates.
2. Enforce rigorous, admin-reviewed advocate verification before an advocate can accept client matters.
3. Offer secure, role-separated portals for Individuals, Advocates, and Administrators.
4. Provide responsible AI assistance (chat, classification, document analysis, timeline extraction) that clearly distinguishes informational guidance from legal advice.

## 4. Target Users

- **Individuals:** Citizens and residents in India seeking legal guidance, document understanding, or representation.
- **Advocates:** Practicing legal professionals seeking verified onboarding, structured client requests, and case workspace tools.
- **Administrators:** Platform operators responsible for advocate verification review, audit logging, and AI service monitoring.

## 5. Individual Portal

Planned capabilities:
- Dashboard summarizing requests, messages, documents, and notifications.
- Create and track legal assistance requests.
- Discover and filter verified advocates.
- Upload and organize case documents securely.
- Real-time messaging with assigned advocates.
- AI assistant, document analysis, document viewer, and case document review.

## 6. Advocate Portal

Planned capabilities:
- Dashboard showing incoming requests, active cases, and verification status.
- Accept/decline incoming matched legal requests.
- Manage active cases, documents, and client messaging.
- Submit professional verification credentials (never auto-approved).
- Configure consultation availability and profile details.
- AI workspace for research, document analysis, and annotated document viewing.

## 7. Admin Portal

Planned capabilities:
- Operational dashboard with platform metrics.
- Verification queue to inspect, approve, or reject advocate submissions.
- Immutable audit log of administrative and security-relevant events.
- AI monitoring for FastAPI service health, latency, and error tracking.

## 8. Core Features

- Role-based authentication via Supabase Auth (`individual`, `advocate`, `admin`).
- Legal request intake, categorization, and advocate matching.
- Advocate professional verification workflow.
- Case and document management with Supabase Storage.
- Real-time messaging via Supabase Realtime.
- Public legal literacy resources.
- FastAPI AI service for RAG chat, matter classification, OCR/PDF analysis, and timeline extraction.

## 9. High-Level Workflows

1. **Individual Intake:** Register → Submit legal request / optionally analyze documents → Connect with a verified advocate → Communicate and track case.
2. **Advocate Onboarding:** Register → Complete profile & submit verification documents → Wait for Admin review → Once verified, manage availability and accept requests.
3. **Admin Governance:** Sign in → Review verification queue → Approve/reject with reason (logged in audit log) → Monitor AI service reliability.

## 10. Functional Requirements

- Separate route areas for `(public)`, `(auth)`, `individual`, `advocate`, and `admin`.
- All protected actions enforced server-side and via Supabase Row Level Security (RLS).
- Admin role assignment prohibited through public registration.
- Advocate verification approval strictly requires an authorized admin action.
- Document processing supports both text-based PDFs (PyMuPDF) and scanned documents (Tesseract OCR).

## 11. Non-Functional Requirements

- **Reliability:** Clear health endpoints on both frontend (`/api/v1/health`) and backend (`/api/v1/health`).
- **Maintainability:** Strict TypeScript on frontend, Pydantic validation on backend, modular folders, and automated tests.
- **Accessibility & Responsiveness:** Mobile-first, WCAG-friendly UI built with Tailwind CSS and shadcn/ui.
- **Observability:** Structured backend logging and admin AI monitoring.

## 12. Security and Privacy

- Sensitive legal documents stored in private Supabase Storage buckets with signed URLs.
- Service-role keys, LLM keys, and `AI_SERVICE_SECRET_KEY` restricted strictly to server environments.
- Zero hardcoded credentials or authentication bypasses.
- Explicit disclaimers that AI outputs are informational and do not constitute legal advice.

## 13. Scope

- **In Scope (Current Task):** Monorepo structure, configurations, placeholders, Supabase client foundation, dev seed script, deployment configs, and documentation.
- **Out of Scope (Current Task):** Business feature implementation, final database schema migrations, Stitch HTML imports, live LLM integrations.

## 14. Pending Decisions

- Final LLM provider, embedding model, and vector dimensions for `pgvector`.
- Exact Bar Council verification checklist and document retention policy.
- Multilingual support scope (English, Hindi, regional languages).
- Notification delivery channels (in-app only vs. email/SMS/WhatsApp).
- Hosting tier and SLA targets for Supabase, Vercel, and Render/Railway.
