import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import {
  CertificateFront,
  type CertificateDocumentData,
} from "@/components/certificates/certificate-document";
import { Button } from "@/components/ui/button";
import { certFontVariablesClassName } from "@/config/typography.config";
import { CertificateExportActions } from "@/features/certificates/certificate-export-actions";
import { getCertificateByCode } from "@/lib/certificates/certificate-service";
import { generateVerificationQrSvg } from "@/lib/certificates/qr";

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

  const qrSvg = await generateVerificationQrSvg(certificate.certCode);

  const data: CertificateDocumentData = {
    certCode: certificate.certCode,
    studentName: certificate.studentName,
    fatherName: certificate.fatherName,
    dateOfBirth: certificate.dateOfBirth,
    issueDate: certificate.issueDate,
    examinerRemarks: certificate.examinerRemarks,
    status: certificate.status,
    exams: certificate.exams,
    result: certificate,
  };

  return (
    <div className={`min-h-screen bg-muted print-reset ${certFontVariablesClassName}`}>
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
            In the print dialog choose A4, Portrait, margins &quot;None&quot; and enable background graphics.
          </p>
          <CertificateExportActions
            targetElementId="certificate-export-target"
            certCode={certificate.certCode}
            studentName={certificate.studentName}
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 overflow-x-auto py-8 print-reset">
        <div id="certificate-export-target" className="w-fit">
          <CertificateFront data={data} qrSvg={qrSvg} />
        </div>
      </div>
    </div>
  );
}
