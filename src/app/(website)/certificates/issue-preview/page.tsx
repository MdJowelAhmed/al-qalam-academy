import type { Metadata } from "next";
import Link from "next/link";
import { Printer, ShieldCheck } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { IssuePreviewForm } from "@/features/certificates/issue-preview-form";
import { getCertificates } from "@/lib/certificates/certificate-service";
import { formatScore } from "@/lib/certificates/grading";
import { getSiteConfig } from "@/lib/data-service";
import { formatDisplayDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Certificate Issuing Preview",
  description: "Demo of the QR-verified certificate and transcript workflow for Al Qalam English Academy.",
  robots: { index: false, follow: false },
};

export default function IssuePreviewPage() {
  const site = getSiteConfig();
  const certificates = getCertificates();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHeader
        eyebrow="Al Qalam English Academy · Demo"
        title="Certificate & Transcript Preview"
        description="Try the grading logic, see the print-ready certificate, and test QR verification with sample records."
        breadcrumbs={[{ label: "Certificate Preview" }]}
        badgeLabel="Phase 1 demo"
        badgeVariant="accent"
      />

      <SectionWrapper>
        <div className="space-y-12">
          <IssuePreviewForm institutionName={site.institutionName} defaultIssueDate={today} />

          <div>
            <SectionHeading
              eyebrow="Sample records"
              title="Issued certificates"
              description="Open the print view to see the A4 certificate and transcript with a working QR code, or check the public verification page."
            />
            <DemoDataBanner
              className="mb-6"
              message="These are sample certificates for testing. Search, filters, QR download and revoke belong to the Phase 2 Admin Dashboard."
            />
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full typography-small">
                    <thead className="bg-muted/60 text-left">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Certificate No.</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Student</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Batch</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Issued</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Score</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Grade</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                        <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {certificates.map((cert) => (
                        <tr key={cert.id} className="border-t border-border">
                          <td className="px-4 py-3 font-mono text-foreground">{cert.certCode}</td>
                          <td className="px-4 py-3 font-medium text-foreground">{cert.studentName}</td>
                          <td className="px-4 py-3 text-muted-foreground">{cert.batchName}</td>
                          <td className="px-4 py-3 text-muted-foreground">{formatDisplayDate(cert.issueDate)}</td>
                          <td className="px-4 py-3 text-right tabular-nums">
                            {formatScore(cert.totalObtained)} / {formatScore(cert.totalMax)}
                          </td>
                          <td className="px-4 py-3 font-semibold text-primary">{cert.grade}</td>
                          <td className="px-4 py-3">
                            <Badge variant={cert.status === "ACTIVE" ? "success" : "warning"}>{cert.status}</Badge>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-2">
                              <Button asChild size="sm" variant="outline">
                                <Link href={`/verify/${cert.certCode}`}>
                                  <ShieldCheck className="size-4" />
                                  Verify
                                </Link>
                              </Button>
                              <Button asChild size="sm">
                                <Link href={`/certificates/${cert.certCode}/print`}>
                                  <Printer className="size-4" />
                                  Print
                                </Link>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
