"""FastAPI application entry point for the Nyaya Saarathi AI Service."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import chat, classify, document_analysis, health, timeline
from app.core.config import get_settings
from app.core.logging import configure_logging, get_logger

settings = get_settings()
configure_logging(debug=settings.debug)
logger = get_logger(__name__)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    logger.info("Starting %s (env=%s)", settings.app_name, settings.app_env)
    yield
    logger.info("Shutting down %s", settings.app_name)


app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    debug=settings.debug,
    lifespan=lifespan,
    description=(
        "Independent AI & document processing service foundation for Nyaya Saarathi. "
        "AI, RAG, and OCR endpoints are stubbed with 501 Not Implemented."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins_list,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "X-AI-Service-Key", "X-Request-ID"],
)

prefix = settings.api_v1_prefix.rstrip("/")
app.include_router(health.router, prefix=prefix)
app.include_router(chat.router, prefix=prefix)
app.include_router(classify.router, prefix=prefix)
app.include_router(document_analysis.router, prefix=prefix)
app.include_router(timeline.router, prefix=prefix)


@app.get("/", tags=["root"])
async def root() -> dict[str, str]:
    """Basic service metadata endpoint."""
    return {
        "service": settings.app_name,
        "status": "ok",
        "api_v1": prefix,
        "health": f"{prefix}/health",
    }
