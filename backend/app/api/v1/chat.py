"""Legal assistant chat endpoint (not yet implemented)."""

from fastapi import APIRouter, HTTPException, status

router = APIRouter(prefix="/chat", tags=["chat"])


@router.post("")
async def chat_not_implemented() -> dict[str, str]:
    """Placeholder for RAG-powered legal assistant chat."""
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Chat endpoint is not implemented in this repository foundation.",
    )
