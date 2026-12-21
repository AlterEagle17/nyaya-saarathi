"""Document classification endpoint foundation (not yet implemented)."""

from fastapi import APIRouter, HTTPException, status

router = APIRouter(prefix="/classify", tags=["classify"])


@router.post("")
async def classify_not_implemented() -> dict[str, str]:
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Classification endpoint is not implemented in this repository foundation.",
    )
