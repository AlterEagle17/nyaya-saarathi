# Nyaya Saarathi — AI Service (`backend/ai_service`)

Independent FastAPI service responsible for AI-related workflows, RAG architecture, embeddings, vector retrieval, PDF text extraction, OCR, classification, and case timelines.

> **Status:** Foundation only. Health endpoint, settings, logging, security helpers, and CORS are implemented. All AI/RAG/OCR endpoints return `501 Not Implemented`. No live AI models, RAG pipelines, or OCR engines are operational yet.

## Local Setup

```bash
cd backend/ai_service
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS / Linux:      source .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

Optional extras (install when implementing those features):
- `pip install -e ".[document-processing]"` — PyMuPDF, pytesseract, Pillow
- `pip install -e ".[rag]"` — Supabase Python SDK

## Tests

```bash
pytest
```

## Endpoints

- `GET /` — Service metadata
- `GET /api/v1/health` — Implemented liveness check
- `POST /api/v1/chat` — Stub (`501 Not Implemented`)
- `POST /api/v1/classify` — Stub (`501 Not Implemented`)
- `POST /api/v1/document-analysis` — Stub (`501 Not Implemented`)
- `POST /api/v1/timeline` — Stub (`501 Not Implemented`)
