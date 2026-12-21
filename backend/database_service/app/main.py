"""FastAPI application entry point for the Database & Business API Service."""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import (
    advocates,
    cases,
    documents,
    health,
    notifications,
    requests,
    users,
)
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
        "Independent Database & Business API service foundation for Nyaya Saarathi "
        "(Supabase-backed). Domain routes are stubbed with 501 Not Implemented."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins_list,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=[
        "Authorization",
        "Content-Type",
        "X-Database-Service-Key",
        "X-Request-ID",
    ],
)

prefix = settings.api_v1_prefix.rstrip("/")
app.include_router(health.router, prefix=prefix)
app.include_router(users.router, prefix=prefix)
app.include_router(advocates.router, prefix=prefix)
app.include_router(requests.router, prefix=prefix)
app.include_router(cases.router, prefix=prefix)
app.include_router(documents.router, prefix=prefix)
app.include_router(notifications.router, prefix=prefix)


@app.get("/", tags=["root"])
async def root() -> dict[str, str]:
    """Basic service metadata endpoint."""
    return {
        "service": settings.app_name,
        "status": "ok",
        "api_v1": prefix,
        "health": f"{prefix}/health",
    }
