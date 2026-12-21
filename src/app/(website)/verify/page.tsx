import type { Metadata } from "next";
import Link from "next/link";
import { QrCode, ShieldCheck, ShieldX } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { VerifyLookupForm } from "@/features/certificates/verify-lookup-form";
import { getCertificates } from "@/lib/certificates/certificate-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Verify a Certificate",
  description:
    "Check whether an Al Qalam English Academy certificate is genuine and active by scanning its QR code or entering its certificate number.",
};

const steps = [
  {
    id: "scan",
    icon: QrCode,
    title: "Scan or enter the number",
    text: "Scan the QR code on the certificate, or type the certificate number printed at the top right.",
  },
  {
    id: "valid",
    icon: ShieldCheck,
    title: "Active certificates match",
    text: "A genuine certificate shows the same student name, issue date, grade and all five exam scores as the paper copy.",
  },
  {
    id: "invalid",
    icon: ShieldX,
    title: "Anything else fails",
    text: "Unknown, altered or revoked certificates show a clear warning. Don't accept a certificate whose details don't match.",
  },
];

export default function VerifyIndexPage() {
  const samples = getCertificates().filter((cert) => cert.isPlaceholderData);

  return (
    <>
      <PageHeader
        eyebrow="Al Qalam English Academy"
        title="Verify a Certificate"
        titleBn="সার্টিফিকেট যাচাই করুন"
        description="Confirm that a certificate was issued by Al Qalam English Academy and is still active."
        breadcrumbs={[{ label: "Verify a Certificate" }]}
      />

      <SectionWrapper containerSize="narrow">
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Look up a certificate</CardTitle>
              <CardDescription>
                The certificate number looks like <span className="font-mono">ENG-26-9F3A1C</span>.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <VerifyLookupForm />
            </CardContent>
          </Card>

          <ol className="grid grid-cols-1 gap-grid md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.id} className="space-y-2 rounded-lg border border-border bg-card p-5">
                <step.icon className="size-5 text-primary" aria-hidden="true" />
                <h2 className="typography-h4 text-foreground">{step.title}</h2>
                <p className="typography-small text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="space-y-3">
            <DemoDataBanner message="Preview mode: the certificates below are samples for testing the verification flow. They aren't real issued certificates." />
            <ul className="flex flex-wrap gap-2">
              {samples.map((cert) => (
                <li key={cert.id}>
                  <Link
                    href={`/verify/${cert.certCode}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 typography-caption font-mono text-foreground transition-standard hover:border-primary hover:text-primary"
                  >
                    {cert.certCode}
                    <span className="font-sans text-muted-foreground">
                      {cert.status === "REVOKED" ? "· revoked" : `· ${cert.grade}`}
                    </span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/verify/ENG-26-000000"
                  className="inline-flex items-center gap-2 rounded-full border border-dashed border-border bg-card px-3 py-1.5 typography-caption font-mono text-muted-foreground transition-standard hover:border-destructive hover:text-destructive"
                >
                  ENG-26-000000 <span className="font-sans">· fake</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
