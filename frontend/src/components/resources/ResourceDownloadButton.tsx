"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Download } from "lucide-react";
import type { LegalResource } from "@/features/resources/mock-data";

interface ResourceDownloadButtonProps {
  resource: LegalResource;
  className?: string;
  iconClassName?: string;
  label?: string;
}

/**
 * Triggers a PDF download when `resource.pdfPath` is available,
 * or navigates to the PDF Unavailable recovery page when missing.
 */
export function ResourceDownloadButton({
  resource,
  className,
  iconClassName = "h-4 w-4",
  label = "Download PDF",
}: ResourceDownloadButtonProps) {
  const router = useRouter();

  const handleDownload = () => {
    if (resource.pdfPath) {
      const link = document.createElement("a");
      link.href = resource.pdfPath;
      link.download = `${resource.id}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }

    router.push(`/resources/unavailable?doc=${encodeURIComponent(resource.id)}`);
  };

  return (
    <button type="button" onClick={handleDownload} className={className}>
      <Download className={iconClassName} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
