"use client";

import * as React from "react";
import { Download, Loader2, Printer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface CertificateExportActionsProps {
  targetElementId: string;
  certCode: string;
  studentName: string;
}

function sanitizeFilename(input: string): string {
  return input
    .trim()
    .replace(/[^a-zA-Z0-9-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

export function CertificateExportActions({
  targetElementId,
  certCode,
  studentName,
}: CertificateExportActionsProps) {
  const [isExporting, setIsExporting] = React.useState(false);

  async function handleDownloadPdf() {
    const element = document.getElementById(targetElementId);
    if (!element) {
      toast.error("Certificate preview is not ready yet.");
      return;
    }

    setIsExporting(true);
    try {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      // Lazy-load heavy PDF/canvas libraries only when the user clicks Download PDF.
      const [{ toPng }, { jsPDF }] = await Promise.all([
        import("html-to-image"),
        import("jspdf"),
      ]);

      const width = element.offsetWidth;
      const height = element.offsetHeight;

      const dataUrl = await toPng(element, {
        width,
        height,
        pixelRatio: 2.5,
        cacheBust: true,
        skipAutoScale: true,
        style: {
          margin: "0",
          transform: "none",
        },
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      pdf.addImage(dataUrl, "PNG", 0, 0, 210, 297, undefined, "FAST");

      const safeName = sanitizeFilename(studentName);
      const filename = safeName
        ? `${certCode}-${safeName}.pdf`
        : `${certCode}.pdf`;
      pdf.save(filename);

      toast.success("PDF downloaded", {
        description: `Saved as ${filename}`,
      });
    } catch (error) {
      console.error("Failed to generate PDF:", error);
      toast.error("Could not generate PDF directly.", {
        description:
          "You can still use the Print button and choose 'Save as PDF'.",
      });
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button
        type="button"
        onClick={handleDownloadPdf}
        disabled={isExporting}
      >
        {isExporting ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Download className="size-4" />
        )}
        {isExporting ? "Generating PDF..." : "Download PDF"}
      </Button>

      <Button
        type="button"
        variant="outline"
        onClick={() => window.print()}
        disabled={isExporting}
      >
        <Printer className="size-4" />
        Print
      </Button>
    </div>
  );
}
