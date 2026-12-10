import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { GalleryGrid } from "@/components/shared/gallery-grid";
import { PageHeader } from "@/components/shared/page-header";
import { getGalleryItems } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Explore illustrative campus, classroom, and Islamic learning hall imagery for Al Qalam Educational Institutions.",
};

export default function GalleryPage() {
  const items = getGalleryItems();

  return (
    <>
      <PageHeader
        eyebrow="Campus Visuals"
        title="Photo Gallery"
        titleBn="ক্যাম্পাস ও কার্যক্রমের ফটো গ্যালারি"
        description="Click any photo to view it in full-screen lightbox mode, or filter by academy."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <SectionWrapper>
        <div className="space-y-8">
          <DemoDataBanner message="Illustrative Gallery Preview: Current photographs are curated conceptual visuals prepared for design review and will be replaced with verified campus photography." />
          <GalleryGrid items={items} />
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
