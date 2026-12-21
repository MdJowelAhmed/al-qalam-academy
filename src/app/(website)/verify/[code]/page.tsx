import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  BadgeCheck,
  CalendarDays,
  GraduationCap,
  ShieldX,
  User,
} from "lucide-react";
import { TranscriptTable } from "@/components/certificates/transcript-table";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  normalizeCertCode,
  verifyCertificate,
  type VerificationOutcome,
} from "@/lib/certificates/certificate-service";
import { cn, formatDisplayDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

interface VerifyPageProps {
  params: Promise<{ code: string }>;
}

export const metadata: Metadata = {
  title: "Certificate Details",
  robots: { index: false, follow: false },
};

function InvalidState({
  code,
  outcome,
}: {
  code: string;
  outcome: VerificationOutcome;
}) {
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
              {isTampered
                ? "Certificate failed the integrity check"
                : "Certificate not found or revoked"}
            </h2>
            <p className="typography-small text-muted-foreground">
              No active certificate matches{" "}
              <span className="font-mono font-semibold text-foreground">
                {code}
              </span>
              . The certificate may be fake, altered, or no longer valid. If you
              think this is a mistake, contact the academy office.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline">
            <Link href="/contact?academy=english-academy">
              Contact the academy
            </Link>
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
        eyebrow="Al Qalam English Academy"
        title="Certificate Details"
        description="Compare these details with the printed certificate. Every field should match."
        breadcrumbs={[
          { label: "Al Qalam English Academy", href: "/english-academy" },
          { label: code },
        ]}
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
                  <BadgeCheck
                    className="size-7 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <p className="typography-h4 text-success">
                      Verified by Al Qalam English Academy
                    </p>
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
                  <AlertTriangle
                    className="size-7 shrink-0 text-destructive"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <p className="typography-h4 text-destructive">
                      This certificate has been revoked
                    </p>
                    <p className="typography-small text-foreground/80">
                      It&apos;s no longer valid and shouldn&apos;t be accepted.
                      {outcome.certificate.revokedReason
                        ? ` Reason: ${outcome.certificate.revokedReason}`
                        : ""}
                    </p>
                  </div>
                </div>
              )}

              <Card className={cn(outcome.state === "revoked" && "opacity-80")}>
                <CardHeader className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      variant={
                        outcome.state === "valid" ? "success" : "warning"
                      }
                    >
                      {outcome.state === "valid" ? "ACTIVE" : "REVOKED"}
                    </Badge>
                    <Badge variant="outline" className="font-mono">
                      {outcome.certificate.certCode}
                    </Badge>
                    {outcome.certificate.isPlaceholderData && (
                      <Badge variant="muted">Sample record</Badge>
                    )}
                  </div>
                  <CardTitle className="typography-h2">
                    {outcome.certificate.studentName}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <dl className="grid grid-cols-1 gap-4 typography-small sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-start gap-2.5">
                      <User
                        className="mt-0.5 size-4 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-muted-foreground">
                          Father&apos;s Name
                        </dt>
                        <dd className="font-semibold text-foreground">
                          {outcome.certificate.fatherName}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CalendarDays
                        className="mt-0.5 size-4 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-muted-foreground">Date of Birth</dt>
                        <dd className="font-semibold text-foreground">
                          {formatDisplayDate(outcome.certificate.dateOfBirth)}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CalendarDays
                        className="mt-0.5 size-4 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-muted-foreground">Date of Test</dt>
                        <dd className="font-semibold text-foreground">
                          {formatDisplayDate(outcome.certificate.issueDate)}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        className="mt-0.5 size-4 text-primary"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-muted-foreground">
                          Overall Band Score
                        </dt>
                        <dd className="font-semibold text-primary">
                          {outcome.certificate.grade}
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <TranscriptTable
                    exams={outcome.certificate.exams}
                    result={outcome.certificate}
                  />

                  {outcome.certificate.examinerRemarks && (
                    <div className="rounded-md border border-border bg-muted/40 p-4">
                      <div className="typography-caption font-semibold uppercase tracking-wider text-muted-foreground">
                        Examiner&apos;s Remarks
                      </div>
                      <p className="mt-1 typography-small italic text-foreground/90">
                        &ldquo;{outcome.certificate.examinerRemarks}&rdquo;
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <InvalidState code={code} outcome={outcome} />
          )}

          {(outcome.state === "valid" || outcome.state === "revoked") &&
            outcome.certificate.isPlaceholderData && (
              <DemoDataBanner message="Sample record: this is a placeholder certificate for testing the QR details flow." />
            )}
        </div>
      </SectionWrapper>
    </>
  );
}
