import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { AcademyCard } from "@/components/shared/academy-card";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { TeacherSlider } from "@/components/shared/teacher-slider";
import { Button } from "@/components/ui/button";
import { layoutConfig } from "@/config/layout.config";
import { CampusShowcaseSection } from "@/features/home/campus-showcase-section";
import { HeroSection } from "@/features/home/hero-section";
import { HighlightsStrip } from "@/features/home/highlights-strip";
import { StudentTrustSection } from "@/features/home/student-trust-section";
import { ValuesSection } from "@/features/home/values-section";
import {
  getAcademies,
  getAcademyById,
  getHomePageContent,
  getInstitutionValues,
  getTeachers,
} from "@/lib/data-service";

export default function HomePage() {
  const academies = getAcademies();
  const englishAcademy = getAcademyById("english-academy");
  const values = getInstitutionValues();
  const englishAcademyTeachers = getTeachers("english-academy");
  const homeContent = getHomePageContent();

  return (
    <>
      {/* 1. Hero Banner + Founder & CEO Spotlight */}
      <HeroSection />

      {/* 2. Institutional Key Highlights Strip */}
      <HighlightsStrip highlights={homeContent.highlights} />

      {/* 3. Two Distinct Institutional Wings */}
      <SectionWrapper>
        <SectionHeading
          eyebrow="দুটি স্বতন্ত্র শিক্ষা প্রতিষ্ঠান"
          title="আমাদের দুটি একাডেমিক উইং"
          description="Al Qalam English Academy এবং Madrasatul Qalam—প্রতিটি প্রতিষ্ঠান নিজস্ব শিক্ষক, সুশৃঙ্খল সিলেবাস ও আলাদা অফিস ব্যবস্থাপনায় পরিচালিত, যেখানে জ্ঞানার্জন ও ইসলামী আদব একসাথে বিকশিত হয়।"
          align="center"
        />

        <div className={layoutConfig.grid.twoCol}>
          {academies.map((academy, index) => (
            <MotionReveal key={academy.id} delay={index * 0.08}>
              <AcademyCard academy={academy} />
            </MotionReveal>
          ))}
        </div>
      </SectionWrapper>

      {/* 4. Core Institutional Values & Educational Ethos */}
      <ValuesSection values={values} />

      {/* 5. Real Campus Life, Offline Classrooms & Student Video */}
      <CampusShowcaseSection
        video={englishAcademy?.heroVideo}
        photos={homeContent.campusPhotos}
      />

      {/* 6. Dedicated Faculty — Al Qalam English Academy (Interactive Auto-Scrolling Slider) */}
      <SectionWrapper surface="subtle">
        <SectionHeading
          eyebrow="সম্মানিত শিক্ষকবৃন্দ"
          title="আল-কলম ইংলিশ একাডেমির অভিজ্ঞ শিক্ষকমণ্ডলী"
          description="আন্তরিক তত্ত্বাবধান, সহজ পাঠদান পদ্ধতি ও শালীন ইসলামী পরিবেশে শিক্ষার্থীদের আত্মবিশ্বাসী করে গড়ে তুলতে নিবেদিত আমাদের শিক্ষকবৃন্দ।"
          action={
            <Button asChild variant="outline" className="font-bengali">
              <Link href="/english-academy">
                ইংলিশ একাডেমি দেখুন
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />

        <TeacherSlider teachers={englishAcademyTeachers} />
      </SectionWrapper>

      {/* 7. Student Voices & Nationwide Trust */}
      <StudentTrustSection reviews={homeContent.studentHighlights} />

      {/* 8. Admissions & Direct WhatsApp CTA */}
      <CTASection />
    </>
  );
}
