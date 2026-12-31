"use client";

function sanitizePdfText(input: string): string {
  // PDF Type1 Helvetica uses WinAnsiEncoding; replace common Unicode symbols safely
  return input
    .replace(/₹/g, "Rs. ")
    .replace(/[•·]/g, "-")
    .replace(/[—–]/g, "-")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[^\x20-\x7E\n]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars = 84): string[] {
  const lines: string[] = [];
  const paragraphs = text.split(/\r?\n/);
  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      lines.push("");
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = "";
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxChars) {
        current += ` ${word}`;
      } else {
        lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

export interface PdfSectionInput {
  heading: string;
  body: string;
}

/**
 * Generates a valid multi-page PDF 1.4 Blob containing the latest approved Case Document sections.
 */
export function generateApprovedCasePdfBlob(options: {
  caseCode: string;
  title: string;
  category: string;
  approvedAt: string;
  sections: PdfSectionInput[];
}): Blob {
  const allLines: { text: string; bold?: boolean; size?: number }[] = [
    { text: `NYAYA SAARATHI - APPROVED CASE DOCUMENT (${options.caseCode})`, bold: true, size: 13 },
    { text: `Category: ${options.category} | Approved: ${options.approvedAt}`, size: 9 },
    { text: "", size: 10 },
    { text: options.title, bold: true, size: 12 },
    { text: "", size: 10 },
  ];

  for (const sec of options.sections) {
    allLines.push({ text: sec.heading.toUpperCase(), bold: true, size: 10 });
    const wrapped = wrapText(sec.body || "Not provided.", 84);
    for (const w of wrapped) {
      allLines.push({ text: w, size: 10 });
    }
    allLines.push({ text: "", size: 9 });
  }

  const linesPerPage = 46;
  const pages: { text: string; bold?: boolean; size?: number }[][] = [];
  for (let i = 0; i < allLines.length; i += linesPerPage) {
    pages.push(allLines.slice(i, i + linesPerPage));
  }
  if (pages.length === 0) pages.push([{ text: options.title, bold: true, size: 12 }]);

  // Build PDF objects:
  // 1: Catalog, 2: Pages, 3: Font Regular (F1), 4: Font Bold (F2), then per-page [PageObj, ContentObj]
  const objects: string[] = [];
  objects.push("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  const pageObjNums: number[] = [];
  for (let p = 0; p < pages.length; p++) {
    pageObjNums.push(5 + p * 2);
  }
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjNums
      .map((n) => `${n} 0 R`)
      .join(" ")}] /Count ${pages.length} >>\nendobj\n`
  );
  objects.push(
    "3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  );
  objects.push(
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n"
  );

  for (let p = 0; p < pages.length; p++) {
    const pageObjNum = 5 + p * 2;
    const contentObjNum = pageObjNum + 1;
    const pageLines = pages[p] ?? [];

    const streamParts: string[] = ["BT\n"];
    let y = 760;
    for (const line of pageLines) {
      const font = line.bold ? "/F2" : "/F1";
      const size = line.size ?? 10;
      const safe = sanitizePdfText(line.text);
      streamParts.push(`${font} ${size} Tf\n1 0 0 1 50 ${y} Tm\n(${safe}) Tj\n`);
      y -= 15;
    }
    streamParts.push("ET\n");
    const stream = streamParts.join("");

    objects.push(
      `${pageObjNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentObjNum} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}endstream\nendobj\n`
    );
  }

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}
