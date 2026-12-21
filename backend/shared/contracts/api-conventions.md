# API Conventions & Service Communication Contracts

## Versioning

- All service endpoints use the `/api/v1` prefix (configurable via `API_V1_PREFIX`).
- Breaking changes require a new API version (`/api/v2`).

## Service-to-Service Authentication Headers

| Caller → Target | Header | Environment Variable |
| --- | --- | --- |
| Trusted Server → AI Service | `X-AI-Service-Key` | `AI_SERVICE_SECRET_KEY` |
| Trusted Server → Database Service | `X-Database-Service-Key` | `DATABASE_SERVICE_SECRET_KEY` |

Secrets must be compared using constant-time equality (`secrets.compare_digest`) and must never be sent to or stored in browser code.

## Correlation / Tracing (Planned)

- Propagate `X-Request-ID` across frontend server handlers, `database_service`, and `ai_service` once distributed tracing is enabled.

## HTTP Status Semantics

- `200 OK` / `201 Created`: Request succeeded.
- `400 Bad Request` / `422 Unprocessable Entity`: Invalid request syntax or validation failure.
- `401 Unauthorized`: Missing or invalid credentials.
- `403 Forbidden`: Authenticated caller lacks permission for the resource or action.
- `404 Not Found`: Resource does not exist.
- `501 Not Implemented`: Route exists as a foundation stub and is not yet implemented.
- `503 Service Unavailable`: Required upstream dependency or server secret is not configured.
