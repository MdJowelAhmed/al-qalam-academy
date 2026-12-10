import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { NewsNoticesBrowser } from "@/features/news/news-notices-browser";
import { getNewsArticles, getNotices } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "News & Notices",
  description:
    "Read official announcements, notices, and campus stories from Al Qalam English Academy and Madrasatul Qalam.",
};

export default function NewsPage() {
  const notices = getNotices();
  const articles = getNewsArticles();

  return (
    <>
      <PageHeader
        eyebrow="Updates & Circulars"
        title="News & Notices"
        titleBn="সংবাদ ও অফিসিয়াল নোটিশ বোর্ড"
        description="Stay connected with institutional circulars, academic calendars, and highlights from both academies."
        breadcrumbs={[{ label: "News & Notices" }]}
      />

      <SectionWrapper>
        <div className="space-y-8">
          <DemoDataBanner message="Sample Notices & Articles: All announcements below are mock placeholders illustrating how official updates will be published." />
          <NewsNoticesBrowser notices={notices} articles={articles} />
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
