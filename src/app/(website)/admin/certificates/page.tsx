import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { PageHeader } from "@/components/shared/page-header";
import { CertificateManager } from "@/features/certificates/certificate-manager";
import { getCertificates } from "@/lib/certificates/certificate-service";
import { getSiteConfig } from "@/lib/data-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Issue & Manage Certificates",
  description:
    "Create unique QR-verified certificates and 5-exam transcripts for Al Qalam English Academy students.",
  robots: { index: false, follow: false },
};

export default function AdminCertificatesPage() {
  const site = getSiteConfig();
  const certificates = getCertificates();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <PageHeader
        eyebrow="Al Qalam English Academy · Admin"
        title="Issue & Manage Certificates"
        titleBn="সার্টিফিকেট তৈরি ও ব্যবস্থাপনা"
        description="Add new students after each 40-day batch, enter their 5 exam marks, generate a unique QR-verified certificate, and print or manage issued records."
        breadcrumbs={[
          { label: "Al Qalam English Academy", href: "/english-academy" },
          { label: "Issue Certificates" },
        ]}
        badgeLabel="Live Certificate Store"
        badgeVariant="primary"
      />

      <SectionWrapper>
        <CertificateManager
          initialCertificates={certificates}
          institutionName={site.institutionName}
          defaultIssueDate={today}
        />
      </SectionWrapper>
    </>
  );
}
