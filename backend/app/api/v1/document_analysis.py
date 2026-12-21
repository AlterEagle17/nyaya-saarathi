"""Document analysis endpoint (not yet implemented)."""

from fastapi import APIRouter, HTTPException, status

router = APIRouter(prefix="/document-analysis", tags=["document-analysis"])


@router.post("")
async def document_analysis_not_implemented() -> dict[str, str]:
    """Placeholder for PDF/OCR extraction and AI document analysis."""
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail=(
            "Document analysis endpoint is not implemented in this repository foundation."
        ),
    )
