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
        eyebrow="আল-কলম ইংলিশ একাডেমি • অ্যাডমিন প্যানেল"
        title="সার্টিফিকেট তৈরি ও ব্যবস্থাপনা"
        titleBn="QR-Verified Academic Assessment Report Form"
        description="প্রতি ৪০ দিনের ব্যাচ শেষে শিক্ষার্থীর নাম, পিতার নাম, জন্ম তারিখ ও ৫টি এক্সামের ব্যান্ড স্কোর যুক্ত করে ইউনিক QR-ভেরিফায়েড A4 পোর্ট্রেট সার্টিফিকেট তৈরি, প্রিন্ট ও PDF ডাউনলোড করুন।"
        breadcrumbs={[
          { label: "Al Qalam English Academy", href: "/english-academy" },
          { label: "Certificates Admin" },
        ]}
        badgeLabel="QR সার্টিফিকেট সিস্টেম"
        badgeVariant="accent"
      />

      <SectionWrapper surface="subtle" withPattern>
        <CertificateManager
          initialCertificates={certificates}
          defaultIssueDate={today}
        />
      </SectionWrapper>
    </div>
  );
}
