"""Cases API foundation (not yet implemented)."""

from fastapi import APIRouter, HTTPException, status

router = APIRouter(prefix="/cases", tags=["cases"])


@router.get("")
async def cases_not_implemented() -> dict[str, str]:
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Cases endpoint is not implemented in this repository foundation.",
    )
