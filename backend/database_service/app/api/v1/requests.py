"""Legal requests API foundation (not yet implemented)."""

from fastapi import APIRouter, HTTPException, status

router = APIRouter(prefix="/requests", tags=["requests"])


@router.get("")
async def requests_not_implemented() -> dict[str, str]:
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Requests endpoint is not implemented in this repository foundation.",
    )
