import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { ProgramsBrowser } from "@/features/programs/programs-browser";
import { getPrograms } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Programs & Courses",
  description:
    "Browse academic programs and courses offered separately by Al Qalam English Academy and Madrasatul Qalam.",
};

export default function ProgramsPage() {
  const programs = getPrograms();

  return (
    <>
      <PageHeader
        eyebrow="Academic Catalog"
        title="Programs & Courses"
        titleBn="একাডেমিক ও ইসলামী শিক্ষাক্রম"
        description="Explore structured educational pathways across Al Qalam English Academy and Madrasatul Qalam. Switch tabs below to view programs for each institution separately."
        breadcrumbs={[{ label: "Programs & Courses" }]}
      />

      <SectionWrapper>
        <div className="space-y-8">
          <DemoDataBanner message="Sample Program Catalog: Program titles, grade spans, and shift schedules are placeholder mock entries pending official curriculum confirmation by each academy." />
          <ProgramsBrowser programs={programs} />
        </div>
      </SectionWrapper>

      <CTASection
        title="Need Help Selecting the Right Program?"
        description="Our academic coordinators at Al Qalam English Academy and Madrasatul Qalam can guide you on age placement, curriculum prerequisites, and assessment schedules."
      />
    </>
  );
}
