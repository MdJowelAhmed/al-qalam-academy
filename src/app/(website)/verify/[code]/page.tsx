import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  BadgeCheck,
  CalendarDays,
  GraduationCap,
  ShieldX,
  Users,
} from "lucide-react";
import { GradeScaleLegend, TranscriptTable } from "@/components/certificates/transcript-table";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VerifyLookupForm } from "@/features/certificates/verify-lookup-form";
import {
  normalizeCertCode,
  verifyCertificate,
  type VerificationOutcome,
} from "@/lib/certificates/certificate-service";
import { formatScore } from "@/lib/certificates/grading";
import { cn, formatDisplayDate } from "@/lib/utils";

// Verification must always reflect the live record (e.g. a revocation).
export const dynamic = "force-dynamic";

interface VerifyPageProps {
  params: Promise<{ code: string }>;
}

export const metadata: Metadata = {
  title: "Certificate Verification Result",
  robots: { index: false, follow: false },
};

function InvalidState({ code, outcome }: { code: string; outcome: VerificationOutcome }) {
  const isTampered = outcome.state === "tampered";
  return (
    <Card className="border-destructive/30">
      <CardContent className="space-y-5 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <ShieldX className="size-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 className="typography-h3 text-destructive">
              {isTampered ? "Certificate failed the integrity check" : "Certificate not found or revoked"}
            </h2>
            <p className="typography-small text-muted-foreground">
              No active certificate matches <span className="font-mono font-semibold text-foreground">{code}</span>.
              The certificate may be fake, altered, mistyped, or no longer valid. Don&apos;t accept it as proof of
              completion. If you think this is a mistake, contact the academy office.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/contact?academy=english-academy">Contact the academy</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default async function VerifyResultPage({ params }: VerifyPageProps) {
  const { code: rawCode } = await params;
  const code = normalizeCertCode(rawCode);
  const outcome = verifyCertificate(code);

  return (
    <>
      <PageHeader
        eyebrow="Certificate Verification"
        title="Verification Result"
        description="Compare these details with the paper certificate. Every field must match."
        breadcrumbs={[{ label: "Verify a Certificate", href: "/verify" }, { label: code }]}
      />

      <SectionWrapper containerSize="narrow">
        <div className="space-y-8">
          {outcome.state === "valid" || outcome.state === "revoked" ? (
            <>
              {outcome.state === "valid" ? (
                <div
                  role="status"
                  className="flex items-start gap-4 rounded-lg border border-success/30 bg-success/10 p-5"
                >
                  <BadgeCheck className="size-7 shrink-0 text-success" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <p className="typography-h4 text-success">Verified by Al Qalam English Academy</p>
                    <p className="typography-small text-foreground/80">
                      This certificate is genuine and currently active.
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  role="alert"
                  className="flex items-start gap-4 rounded-lg border border-destructive/30 bg-destructive/10 p-5"
                >
                  <AlertTriangle className="size-7 shrink-0 text-destructive" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <p className="typography-h4 text-destructive">This certificate has been revoked</p>
                    <p className="typography-small text-foreground/80">
                      It&apos;s no longer valid and shouldn&apos;t be accepted.
                      {outcome.certificate.revokedReason ? ` Reason: ${outcome.certificate.revokedReason}` : ""}
                    </p>
                  </div>
                </div>
              )}

              <Card className={cn(outcome.state === "revoked" && "opacity-80")}>
                <CardHeader className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={outcome.state === "valid" ? "success" : "warning"}>
                      {outcome.state === "valid" ? "ACTIVE" : "REVOKED"}
                    </Badge>
                    <Badge variant="outline" className="font-mono">
                      {outcome.certificate.certCode}
                    </Badge>
                    {outcome.certificate.isPlaceholderData && <Badge variant="muted">Sample record</Badge>}
                  </div>
                  <CardTitle className="typography-h2">{outcome.certificate.studentName}</CardTitle>
                  <p className="typography-small text-muted-foreground">{outcome.certificate.courseTitle}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <dl className="grid grid-cols-1 gap-4 typography-small sm:grid-cols-3">
                    <div className="flex items-start gap-2.5">
                      <CalendarDays className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                      <div>
                        <dt className="text-muted-foreground">Issue date</dt>
                        <dd className="font-semibold text-foreground">
                          {formatDisplayDate(outcome.certificate.issueDate)}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Users className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                      <div>
                        <dt className="text-muted-foreground">Batch</dt>
                        <dd className="font-semibold text-foreground">{outcome.certificate.batchName}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                      <div>
                        <dt className="text-muted-foreground">Result</dt>
                        <dd className="font-semibold text-foreground">
                          Grade {outcome.certificate.grade} ·{" "}
                          {formatScore(outcome.certificate.totalObtained)} / {formatScore(outcome.certificate.totalMax)} ·{" "}
                          {outcome.certificate.percentage.toFixed(1)}%
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <TranscriptTable exams={outcome.certificate.exams} result={outcome.certificate} />
                  <GradeScaleLegend />

                  <p className="typography-caption text-muted-foreground">
                    Student reference (masked): {outcome.certificate.studentRef}
                  </p>
                </CardContent>
              </Card>
            </>
          ) : (
            <InvalidState code={code} outcome={outcome} />
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Check another certificate</CardTitle>
            </CardHeader>
            <CardContent>
              <VerifyLookupForm />
            </CardContent>
          </Card>

          {(outcome.state === "valid" || outcome.state === "revoked") &&
            outcome.certificate.isPlaceholderData && (
              <DemoDataBanner message="Sample record: this is a placeholder certificate for testing the verification flow." />
            )}
        </div>
      </SectionWrapper>
    </>
  );
}
