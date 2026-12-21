"""Service-to-service security foundation."""

import secrets

from fastapi import Header, HTTPException, status

from app.core.config import get_settings


async def verify_ai_service_key(
    x_ai_service_key: str | None = Header(default=None, alias="X-AI-Service-Key"),
) -> None:
    """Validate the shared secret header sent by trusted server-side callers.

    NOTE: This dependency must be attached to protected AI endpoints once
    real feature implementations begin. Never expose AI_SERVICE_SECRET_KEY
    to browser-side frontend code.
    """
    settings = get_settings()
    if not settings.ai_service_secret_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="AI_SERVICE_SECRET_KEY is not configured on the server.",
        )

    if not x_ai_service_key or not secrets.compare_digest(
        x_ai_service_key, settings.ai_service_secret_key
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing AI service credentials.",
        )
