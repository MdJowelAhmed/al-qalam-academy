import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import {
  CertificateFront,
  CertificateTranscriptSheet,
  type CertificateDocumentData,
} from "@/components/certificates/certificate-document";
import { Button } from "@/components/ui/button";
import { PrintButton } from "@/features/certificates/print-button";
import { getCertificateByCode } from "@/lib/certificates/certificate-service";
import { generateVerificationQrSvg } from "@/lib/certificates/qr";
import { shortFingerprint } from "@/lib/certificates/signature";
import { getSiteConfig } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Print Certificate",
  robots: { index: false, follow: false },
};

interface PrintPageProps {
  params: Promise<{ code: string }>;
}

export default async function CertificatePrintPage({ params }: PrintPageProps) {
  const { code } = await params;
  const certificate = getCertificateByCode(code);
  if (!certificate) notFound();

  const site = getSiteConfig();
  const qrSvg = await generateVerificationQrSvg(certificate.certCode);

  const data: CertificateDocumentData = {
    certCode: certificate.certCode,
    studentName: certificate.studentName,
    studentRef: certificate.studentRef,
    courseTitle: certificate.courseTitle,
    batchName: certificate.batchName,
    issueDate: certificate.issueDate,
    status: certificate.status,
    exams: certificate.exams,
    result: certificate,
    fingerprint: shortFingerprint(certificate.signatureHash),
  };

  return (
    <div className="min-h-screen bg-muted print-reset">
      <div className="no-print sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="layout-container-wide flex flex-wrap items-center justify-between gap-3 py-3">
          <Button asChild variant="ghost">
            <Link href="/admin/certificates">
              <ArrowLeft className="size-4" />
              Back to Certificates
            </Link>
          </Button>
          <p className="flex items-center gap-2 typography-caption text-muted-foreground">
            <Info className="size-4 text-info" aria-hidden="true" />
            In the print dialog choose A4, Landscape, margins &quot;None&quot; and enable background graphics.
          </p>
          <PrintButton />
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 overflow-x-auto py-8 print-reset">
        <CertificateFront data={data} qrSvg={qrSvg} institutionName={site.institutionName} />
        <CertificateTranscriptSheet data={data} qrSvg={qrSvg} institutionName={site.institutionName} />
      </div>
    </div>
  );
}
