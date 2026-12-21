"""Security helpers for server-to-server Database Service authentication."""

import secrets

from fastapi import Header, HTTPException, status

from app.core.config import get_settings


async def verify_database_service_key(
    x_database_service_key: str | None = Header(
        default=None, alias="X-Database-Service-Key"
    ),
) -> None:
    """Verify the shared secret sent by trusted server-side callers."""
    settings = get_settings()
    if not settings.database_service_secret_key:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="DATABASE_SERVICE_SECRET_KEY is not configured.",
        )

    if not x_database_service_key or not secrets.compare_digest(
        x_database_service_key, settings.database_service_secret_key
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing database service credentials.",
        )
