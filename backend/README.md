# Nyaya Saarathi — Backend AI Service

Independent Python FastAPI service for Nyaya Saarathi, deployable on **Railway** or **Render** using `backend/` as the root directory.

## Status

Repository initialization foundation only:
- FastAPI entry point (`app/main.py`)
- Pydantic settings management (`app/core/config.py`)
- Logging setup (`app/core/logging.py`)
- Service-to-service API key security helper (`app/core/security.py`)
- Health endpoint (`GET /api/v1/health`)
- Planned AI endpoints returning `501 Not Implemented`: `chat`, `classify`, `document-analysis`, `timeline`
- Placeholder foundation modules for `rag/` and `document_processing/`

## Local Setup

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS / Linux:
# source .venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## Testing

```bash
pytest
```

## Endpoints

- `GET /` — Service metadata summary
- `GET /api/v1/health` — Liveness/health check
- `POST /api/v1/chat` — `501 Not Implemented`
- `POST /api/v1/classify` — `501 Not Implemented`
- `POST /api/v1/document-analysis` — `501 Not Implemented`
- `POST /api/v1/timeline` — `501 Not Implemented`

## Deployment

- **Render:** Use [`render.yaml`](./render.yaml) with `backend/` as the service root directory.
- **Railway:** Point the service root directory to `backend/` so it builds using [`Dockerfile`](./Dockerfile).
- Configure secrets (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `AI_SERVICE_SECRET_KEY`, `LLM_API_KEY`, `ALLOWED_ORIGINS`) in the hosting platform's environment variables.
