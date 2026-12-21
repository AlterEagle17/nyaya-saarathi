# Nyaya Saarathi — Database & Business API Service (`backend/database_service`)

Independent FastAPI service responsible for Supabase communication, business API workflows, user/advocate profiles, legal requests, cases, document metadata, and notifications.

> **Status:** Foundation only. FastAPI initialization, Pydantic settings, Supabase client factory, structured logging, security helpers, CORS, and health/config tests are implemented. No database tables are assumed to exist, and all domain endpoints return `501 Not Implemented`.

## Local Setup

```bash
cd backend/database_service
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS / Linux:      source .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8002
```

## Tests

```bash
pytest
```

## Endpoints

- `GET /` — Service metadata
- `GET /api/v1/health` — Implemented liveness check (reports `supabase_configured` boolean without claiming a live DB connection)
- `/api/v1/users` — Stub (`501 Not Implemented`)
- `/api/v1/advocates` — Stub (`501 Not Implemented`)
- `/api/v1/requests` — Stub (`501 Not Implemented`)
- `/api/v1/cases` — Stub (`501 Not Implemented`)
- `/api/v1/documents` — Stub (`501 Not Implemented`)
- `/api/v1/notifications` — Stub (`501 Not Implemented`)
