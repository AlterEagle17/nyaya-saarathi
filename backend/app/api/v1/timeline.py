"""Case timeline extraction endpoint (not yet implemented)."""

from fastapi import APIRouter, HTTPException, status

router = APIRouter(prefix="/timeline", tags=["timeline"])


@router.post("")
async def timeline_not_implemented() -> dict[str, str]:
    """Placeholder for chronological event extraction from case documents."""
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Timeline endpoint is not implemented in this repository foundation.",
    )
