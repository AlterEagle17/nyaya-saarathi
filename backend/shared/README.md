# Shared Backend Foundation (`backend/shared`)

Documents shared API conventions, response envelopes, error formats, and service-to-service communication contracts used across both independent FastAPI services:

- `backend/ai_service/` (AI & document processing service)
- `backend/database_service/` (Database & business API service)

## Design Principle

Both services must remain **independently deployable** with their own `pyproject.toml`, `Dockerfile`, and environment configuration. Avoid runtime Python import coupling between `ai_service`, `database_service`, and `shared/`. Treat `shared/` as the single source of truth for agreed contracts and schemas.

## Contents

- `contracts/` — API contract conventions, authentication headers, and service communication rules.
- `schemas/` — Common response and error envelope definitions.
