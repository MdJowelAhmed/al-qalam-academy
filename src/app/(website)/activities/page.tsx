import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { ActivitiesBrowser } from "@/features/activities/activities-browser";
import { getActivities } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Activities & Events",
  description:
    "Discover academic showcases, Quranic Qira'at assemblies, parent dialogues, and co-curricular events at Al Qalam Educational Institutions.",
};

export default function ActivitiesPage() {
  const activities = getActivities();

  return (
    <>
      <PageHeader
        eyebrow="Campus & Student Life"
        title="Activities & Events"
        titleBn="সহ-শিক্ষা কার্যক্রম ও অনুষ্ঠানসমূহ"
        description="Purposeful academic, Islamic, and community gatherings that cultivate confidence, teamwork, and joyful learning."
        breadcrumbs={[{ label: "Activities & Events" }]}
      />

      <SectionWrapper>
        <div className="space-y-8">
          <DemoDataBanner message="Sample Event Listing: Activity dates, venues, and descriptions below are illustrative mock entries prepared for website review." />
          <ActivitiesBrowser activities={activities} />
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
