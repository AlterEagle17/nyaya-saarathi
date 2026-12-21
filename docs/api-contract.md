# API Contract — Nyaya Saarathi

> **Status:** Foundation contract. Implemented endpoints are explicitly marked; all domain and AI endpoints are currently **planned (`501 Not Implemented`)**.

Cross-service conventions and error envelopes are maintained in [`backend/shared/contracts/api-conventions.md`](../backend/shared/contracts/api-conventions.md) and [`backend/shared/schemas/common-responses.md`](../backend/shared/schemas/common-responses.md).

## Frontend Route Handlers (`http://localhost:3000/api/v1`)

| Method | Path | Status | Notes |
| --- | --- | --- | --- |
| `GET` | `/api/v1/health` | **Implemented** | Basic Next.js liveness metadata |

## AI Service (`http://localhost:8001/api/v1`)

| Method | Path | Status | Auth (Planned) | Notes |
| --- | --- | --- | --- | --- |
| `GET` | `/` | **Implemented** | Public | Service metadata |
| `GET` | `/api/v1/health` | **Implemented** | Public | Liveness response |
| `POST` | `/api/v1/chat` | **Planned (`501`)** | `X-AI-Service-Key` | RAG legal assistant chat |
| `POST` | `/api/v1/classify` | **Planned (`501`)** | `X-AI-Service-Key` | Request/document classification |
| `POST` | `/api/v1/document-analysis` | **Planned (`501`)** | `X-AI-Service-Key` | PDF/OCR extraction & clause review |
| `POST` | `/api/v1/timeline` | **Planned (`501`)** | `X-AI-Service-Key` | Chronological case timeline |

## Database & Business API Service (`http://localhost:8002/api/v1`)

| Method | Path | Status | Auth (Planned) | Notes |
| --- | --- | --- | --- | --- |
| `GET` | `/` | **Implemented** | Public | Service metadata |
| `GET` | `/api/v1/health` | **Implemented** | Public | Liveness + `supabase_configured` flag |
| `GET` | `/api/v1/users` | **Planned (`501`)** | `X-Database-Service-Key` / JWT | User data operations |
| `GET` | `/api/v1/advocates` | **Planned (`501`)** | `X-Database-Service-Key` / JWT | Advocate profiles & verification |
| `GET` | `/api/v1/requests` | **Planned (`501`)** | `X-Database-Service-Key` / JWT | Legal request lifecycle |
| `GET` | `/api/v1/cases` | **Planned (`501`)** | `X-Database-Service-Key` / JWT | Case management |
| `GET` | `/api/v1/documents` | **Planned (`501`)** | `X-Database-Service-Key` / JWT | Document metadata |
| `GET` | `/api/v1/notifications` | **Planned (`501`)** | `X-Database-Service-Key` / JWT | User notifications |
