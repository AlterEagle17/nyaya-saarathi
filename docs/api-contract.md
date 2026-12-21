# API Contract Template — Nyaya Saarathi

> **Status:** Planning template only. Final request and response schemas must be agreed upon by all three developers before implementing live endpoints.

## Base URLs

| Service | Local Development | Prefix |
| --- | --- | --- |
| Frontend Route Handlers | `http://localhost:3000` | `/api/v1` |
| Backend FastAPI AI Service | `http://localhost:8000` | `/api/v1` |

## Authentication & Security Conventions

- **Frontend routes:** Authenticate via Supabase Auth session cookies.
- **Backend AI routes (server-to-server):** Expect `X-AI-Service-Key` matching `AI_SERVICE_SECRET_KEY`. Never send this header from browser code.

## Implemented Foundation Endpoints

| Method | Path | Service | Status | Notes |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/health` | Frontend | Active | Returns basic JSON health metadata |
| `GET` | `/api/v1/health` | Backend | Active | Returns `HealthResponse` (`status`, `service`, `environment`, `version`, `timestamp`) |

## Stubbed AI Endpoints (`501 Not Implemented`)

| Method | Path | Service | Purpose | Schema Status |
| --- | --- | --- | --- | --- |
| `POST` | `/api/v1/chat` | Backend | Grounded legal assistant RAG chat | TBD |
| `POST` | `/api/v1/classify` | Backend | Legal matter category/urgency classification | TBD |
| `POST` | `/api/v1/document-analysis` | Backend | PDF/OCR extraction, summary, and clause highlights | TBD |
| `POST` | `/api/v1/timeline` | Backend | Chronological event extraction from documents | TBD |

## Endpoint Specification Template

Copy this section for each newly approved endpoint:

### `[METHOD] /api/v1/<resource>`

- **Owner:** `<Member 1 | Member 2 | Member 3>`
- **Caller / Auth:** `<Public | Authenticated Role | Server-to-Server Secret>`
- **Purpose:** `<Short description>`
- **Request Body:** `<TBD — link Pydantic/Zod schema once approved>`
- **Success Response (`200` / `201`):** `<TBD>`
- **Error Responses:** `400` Validation error, `401` Unauthenticated, `403` Forbidden, `404` Not found, `429` Rate limited, `500` Internal error.
- **Notes / Rate Limits:** `<TBD>`

## Pending Decisions

- Standard error envelope format (`{ error: { code, message, details } }` vs FastAPI `detail`).
- Streaming response format (SSE vs JSON) for `/api/v1/chat`.
- Async job polling vs synchronous responses for large OCR/PDF document analysis.
