"""Notifications API foundation (not yet implemented)."""

from fastapi import APIRouter, HTTPException, status

router = APIRouter(prefix="/notifications", tags=["notifications"])


@router.get("")
async def notifications_not_implemented() -> dict[str, str]:
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Notifications endpoint is not implemented in this repository foundation.",
    )
