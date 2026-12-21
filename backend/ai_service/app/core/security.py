"""Security helpers for server-to-server AI Service authentication."""

import secrets

from fastapi import Header, HTTPException, status

from app.core.config import get_settings


async def verify_ai_service_key(
    x_ai_service_key: str | None = Header(default=None, alias="X-AI-Service-Key"),
) -> None:
    """Verify the shared secret sent by trusted server-side callers."""
    settings = get_settings()
    if not settings.ai_service_secret_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI_SERVICE_SECRET_KEY is not configured.",
        )

    if not x_ai_service_key or not secrets.compare_digest(
        x_ai_service_key, settings.ai_service_secret_key
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing AI service credentials.",
        )
