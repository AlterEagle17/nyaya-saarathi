"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileImage,
  FileText,
  Loader2,
  Maximize2,
  Minimize2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export type DetectedFileKind = "pdf" | "image" | "doc" | "unsupported";

export interface FilePreviewModalProps {
  open: boolean;
  onClose: () => void;
  fileName: string;
  fileUrl?: string;
  mimeType?: string;
  subtitle?: string;
}

export function detectFileKind(fileName: string, mimeType?: string): {
  kind: DetectedFileKind;
  extLabel: string;
} {
  const mime = (mimeType ?? "").toLowerCase();
  const ext = fileName.split(".").pop()?.toLowerCase() ?? "";

  if (mime === "application/pdf" || ext === "pdf") {
    return { kind: "pdf", extLabel: "PDF" };
  }
  if (
    mime === "image/jpeg" ||
    mime === "image/png" ||
    mime === "image/webp" ||
    ext === "jpg" ||
    ext === "jpeg" ||
    ext === "png" ||
    ext === "webp"
  ) {
    return {
      kind: "image",
      extLabel: ext ? ext.toUpperCase() : "IMAGE",
    };
  }
  if (
    mime === "application/msword" ||
    mime ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    ext === "doc" ||
    ext === "docx"
  ) {
    return { kind: "doc", extLabel: ext ? ext.toUpperCase() : "DOC" };
  }
  return {
    kind: "unsupported",
    extLabel: ext ? ext.toUpperCase() : "FILE",
  };
}

function isValidPreviewUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("blob:") ||
    trimmed.startsWith("data:")
  ) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function FilePreviewModal({
  open,
  onClose,
  fileName,
  fileUrl,
  mimeType,
  subtitle,
}: FilePreviewModalProps) {
  const { kind, extLabel } = useMemo(
    () => detectFileKind(fileName, mimeType),
    [fileName, mimeType]
  );

  const hasValidUrl = isValidPreviewUrl(fileUrl);

  // Shared / PDF / Image viewer states
  const [pdfPage, setPdfPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [fitMode, setFitMode] = useState<"fit" | "manual">("fit");
  const [loadError, setLoadError] = useState(false);
  const [imageDimensions, setImageDimensions] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setPdfPage(1);
    setZoom(100);
    setFitMode("fit");
    setLoadError(false);
    setImageDimensions(null);
    setDownloading(false);
    setDownloadError(null);
  }, [open, fileName, fileUrl]);

  const handleDownload = async () => {
    if (!hasValidUrl || !fileUrl || downloading) return;
    setDownloading(true);
    setDownloadError(null);

    try {
      const triggerAnchor = (href: string) => {
        const a = document.createElement("a");
        a.href = href;
        a.download = fileName;
        a.rel = "noopener noreferrer";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      };

      if (fileUrl.startsWith("blob:") || fileUrl.startsWith("data:")) {
        triggerAnchor(fileUrl);
      } else {
        const response = await fetch(fileUrl);
        if (!response.ok) {
          throw new Error(`Download failed (HTTP ${response.status}).`);
        }
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        triggerAnchor(objectUrl);
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      }
    } catch (err) {
      setDownloadError(
        err instanceof Error
          ? err.message
          : "Unable to download the file. Please try again."
      );
    } finally {
      setDownloading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  const pdfSrc =
    hasValidUrl && kind === "pdf"
      ? `${fileUrl}#page=${pdfPage}&zoom=${
          fitMode === "fit" ? "page-width" : zoom
        }`
      : undefined;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#17212B]/80 backdrop-blur-[2px] flex items-center justify-center p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`File Preview: ${fileName}`}
    >
      <div className="w-full max-w-5xl h-[92dvh] bg-white rounded-xl border border-ink/15 shadow-2xl flex flex-col overflow-hidden">
        {/* Viewer Header */}
        <header className="shrink-0 px-4 sm:px-5 py-3 bg-[#17212B] text-white flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-[#315CFF]/25 text-white flex items-center justify-center shrink-0">
              {kind === "image" ? (
                <FileImage className="w-4 h-4" />
              ) : (
                <FileText className="w-4 h-4" />
              )}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-sm sm:text-base font-semibold truncate">
                  {fileName}
                </h3>
                <span className="px-2 py-0.5 rounded bg-white/15 text-[11px] font-semibold uppercase tracking-wide shrink-0">
                  {extLabel}
                </span>
                {imageDimensions && (
                  <span className="text-[11px] text-white/70 tabular-nums shrink-0">
                    {imageDimensions.width} × {imageDimensions.height}px
                  </span>
                )}
              </div>
              {subtitle && (
                <p className="text-xs text-white/70 truncate mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownload}
              disabled={!hasValidUrl || downloading}
              title={
                !hasValidUrl
                  ? "File unavailable in demo mode."
                  : `Download ${fileName}`
              }
              aria-label={
                !hasValidUrl
                  ? "File unavailable in demo mode"
                  : `Download ${fileName}`
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#315CFF] hover:bg-[#315CFF]/90 disabled:bg-white/10 disabled:text-white/45 disabled:cursor-not-allowed text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
            >
              {downloading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>
                {downloading
                  ? "Downloading..."
                  : !hasValidUrl
                  ? "File unavailable in demo mode."
                  : "Download"}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close file viewer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
          </div>
        </header>

        {downloadError && (
          <div
            role="alert"
            className="shrink-0 px-4 sm:px-5 py-2 bg-red-50 border-b border-red-200 text-xs text-red-800 flex items-center justify-between gap-2"
          >
            <span>{downloadError}</span>
            <button
              type="button"
              onClick={() => setDownloadError(null)}
              className="font-semibold underline cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Viewer Controls Toolbar (for PDF and Image) */}
        {(kind === "pdf" || kind === "image") && (
          <div className="shrink-0 px-4 sm:px-5 py-2.5 bg-[#F6F5F0] border-b border-ink/10 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              {kind === "pdf" && (
                <div className="inline-flex items-center gap-1 bg-white border border-ink/15 rounded-lg px-1.5 py-1">
                  <button
                    type="button"
                    disabled={pdfPage <= 1 || !hasValidUrl}
                    onClick={() => setPdfPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                    className="p-1 rounded hover:bg-[#F6F5F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 text-[#17212B]" />
                  </button>
                  <span className="px-2 font-semibold text-[#17212B] tabular-nums">
                    Page {pdfPage}
                  </span>
                  <button
                    type="button"
                    disabled={!hasValidUrl}
                    onClick={() => setPdfPage((p) => p + 1)}
                    aria-label="Next page"
                    className="p-1 rounded hover:bg-[#F6F5F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#17212B]" />
                  </button>
                </div>
              )}

              <div className="inline-flex items-center gap-1 bg-white border border-ink/15 rounded-lg px-1.5 py-1">
                <button
                  type="button"
                  disabled={!hasValidUrl}
                  onClick={() => {
                    setFitMode("manual");
                    setZoom((z) => Math.max(25, z - 25));
                  }}
                  aria-label="Zoom out"
                  className="p-1 rounded hover:bg-[#F6F5F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5 text-[#17212B]" />
                </button>
                <span className="px-2 font-semibold text-[#17212B] tabular-nums min-w-[3.2rem] text-center">
                  {fitMode === "fit" ? "Fit" : `${zoom}%`}
                </span>
                <button
                  type="button"
                  disabled={!hasValidUrl}
                  onClick={() => {
                    setFitMode("manual");
                    setZoom((z) => Math.min(300, z + 25));
                  }}
                  aria-label="Zoom in"
                  className="p-1 rounded hover:bg-[#F6F5F0] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5 text-[#17212B]" />
                </button>
              </div>

              <button
                type="button"
                disabled={!hasValidUrl}
                onClick={() => {
                  if (fitMode === "fit") {
                    setFitMode("manual");
                    setZoom(100);
                  } else {
                    setFitMode("fit");
                  }
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-ink/15 hover:border-[#315CFF] font-semibold text-[#17212B] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                {fitMode === "fit" ? (
                  <>
                    <Maximize2 className="w-3.5 h-3.5 text-[#315CFF]" />
                    <span>100% Size</span>
                  </>
                ) : (
                  <>
                    <Minimize2 className="w-3.5 h-3.5 text-[#315CFF]" />
                    <span>{kind === "pdf" ? "Fit to Width" : "Fit to Screen"}</span>
                  </>
                )}
              </button>
            </div>

            {hasValidUrl && (
              <div className="flex items-center gap-2">
                {kind === "image" && (
                  <a
                    href={fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-ink/15 hover:border-[#315CFF] font-semibold text-[#17212B]"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#315CFF]" />
                    <span>Full Resolution</span>
                  </a>
                )}
                <a
                  href={fileUrl}
                  download={fileName}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#315CFF] text-white hover:bg-[#17212B] font-semibold transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            )}
          </div>
        )}

        {/* Viewer Body */}
        <div className="flex-1 min-h-0 bg-[#E9E7E0] overflow-auto flex items-center justify-center p-3 sm:p-6">
          {kind === "pdf" && hasValidUrl && !loadError && pdfSrc ? (
            <iframe
              key={pdfSrc}
              src={pdfSrc}
              title={`PDF Preview: ${fileName}`}
              onError={() => setLoadError(true)}
              className="w-full h-full min-h-[500px] bg-white rounded-lg border border-ink/15 shadow-sm"
            />
          ) : kind === "image" && hasValidUrl && !loadError ? (
            <div className="w-full h-full flex items-center justify-center overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={fileUrl}
                alt={fileName}
                onLoad={(e) => {
                  const target = e.currentTarget;
                  setImageDimensions({
                    width: target.naturalWidth,
                    height: target.naturalHeight,
                  });
                }}
                onError={() => setLoadError(true)}
                style={
                  fitMode === "fit"
                    ? { maxWidth: "100%", maxHeight: "100%" }
                    : { width: `${zoom}%`, maxWidth: "none" }
                }
                className="object-contain rounded-lg shadow-md bg-white"
              />
            </div>
          ) : kind === "doc" ? (
            <div className="max-w-md w-full bg-white border border-ink/15 rounded-xl p-6 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#315CFF]/10 text-[#315CFF] flex items-center justify-center mx-auto">
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-display text-base font-semibold text-[#17212B]">
                  {extLabel} Document Preview Unsupported in Browser
                </h4>
                <p className="text-xs sm:text-sm text-ink/70 leading-relaxed">
                  Browsers cannot natively render <span className="font-mono">{extLabel}</span>{" "}
                  files inline.
                  {hasValidUrl
                    ? " Download or open the file directly to inspect its full contents."
                    : " No real file URL is attached to this demo record."}
                </p>
              </div>
              {hasValidUrl && (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <a
                    href={fileUrl}
                    download={fileName}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#315CFF] text-white hover:bg-[#17212B] text-xs font-semibold transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download {extLabel}</span>
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="max-w-md w-full bg-white border border-ink/15 rounded-xl p-6 text-center space-y-3 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h4 className="font-display text-base font-semibold text-[#17212B]">
                {loadError
                  ? "Unable to Load File"
                  : !hasValidUrl
                  ? "Demo Placeholder — File Unavailable"
                  : "Unsupported File Format"}
              </h4>
              <p className="text-xs sm:text-sm text-ink/70 leading-relaxed">
                {loadError ? (
                  <>
                    The file URL for <span className="font-mono font-semibold">{fileName}</span>{" "}
                    could not be loaded or is invalid.
                  </>
                ) : !hasValidUrl ? (
                  <>
                    No real <span className="font-mono font-semibold">{extLabel}</span> file URL
                    is attached to <span className="font-mono font-semibold">{fileName}</span> in
                    this demo dataset. When connected to storage, the full {extLabel} viewer will
                    render here.
                  </>
                ) : (
                  <>
                    Format <span className="font-mono font-semibold">{extLabel}</span> is not
                    supported for inline preview.
                  </>
                )}
              </p>
              {hasValidUrl && (
                <a
                  href={fileUrl}
                  download={fileName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#17212B] text-white hover:bg-[#315CFF] text-xs font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Original File</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
