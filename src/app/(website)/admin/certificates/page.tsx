import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { PageHeader } from "@/components/shared/page-header";
import { certFontVariablesClassName } from "@/config/typography.config";
import { CertificateManager } from "@/features/certificates/certificate-manager";
import { getCertificates } from "@/lib/certificates/certificate-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin — Issue & Manage Certificates",
  description:
    "Create unique QR-verified certificates for Al Qalam English Academy students.",
  robots: { index: false, follow: false },
};

export default function AdminCertificatesPage() {
  const certificates = getCertificates();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className={certFontVariablesClassName}>
      <PageHeader
        eyebrow="Al Qalam English Academy · Admin"
        title="Issue & Manage Certificates"
        titleBn="সার্টিফিকেট তৈরি ও ব্যবস্থাপনা"
        description="Add new candidates after each 40-day batch with their father's name, date of birth, and 5 exam band scores to generate a unique QR-verified A4 portrait certificate."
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
          defaultIssueDate={today}
        />
      </SectionWrapper>
    </div>
  );
}
