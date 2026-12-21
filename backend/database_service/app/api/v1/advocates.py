"""Advocates API foundation (not yet implemented)."""

from fastapi import APIRouter, HTTPException, status

router = APIRouter(prefix="/advocates", tags=["advocates"])


@router.get("")
async def advocates_not_implemented() -> dict[str, str]:
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Advocates endpoint is not implemented in this repository foundation.",
    )
