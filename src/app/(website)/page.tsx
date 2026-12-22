import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { AcademyCard } from "@/components/shared/academy-card";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { ProgramCard } from "@/components/shared/program-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { TeacherCard } from "@/components/shared/teacher-card";
import { Button } from "@/components/ui/button";
import { layoutConfig } from "@/config/layout.config";
import { HeroSection } from "@/features/home/hero-section";
import { ValuesSection } from "@/features/home/values-section";
import {
  getAcademies,
  getFeaturedPrograms,
  getInstitutionValues,
  getTeachers,
} from "@/lib/data-service";

export default function HomePage() {
  const academies = getAcademies();
  const values = getInstitutionValues();
  const featuredPrograms = getFeaturedPrograms(4);
  const englishAcademyTeachers = getTeachers("english-academy");

  return (
    <>
      <HeroSection />

      {/* Two Distinct Institutional Wings */}
      <SectionWrapper>
        <SectionHeading
          eyebrow="Two Dedicated Wings"
          title="Our Sister Educational Institutions"
          titleBn="আমাদের দুটি স্বতন্ত্র শিক্ষা প্রতিষ্ঠান"
          description="Al Qalam English Academy and Madrasatul Qalam operate with dedicated faculty, structured curricula, and separate offices united by a shared commitment to excellence and Adab."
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

      {/* Core Institutional Values */}
      <ValuesSection values={values} />

      {/* Featured Programs */}
      <SectionWrapper>
        <SectionHeading
          eyebrow="Academic Pathways"
          title="Featured Programs & Courses"
          titleBn="উল্লেখযোগ্য একাডেমিক ও ইসলামী প্রোগ্রামসমূহ"
          description="Explore sample academic tracks across both Al Qalam English Academy and Madrasatul Qalam."
          action={
            <Button asChild variant="outline">
              <Link href="/programs">
                View All Programs
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />

        <div className={layoutConfig.grid.twoCol}>
          {featuredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </SectionWrapper>

      {/* Featured Faculty — Al Qalam English Academy */}
      <SectionWrapper surface="subtle">
        <SectionHeading
          eyebrow="Dedicated Educators"
          title="Meet Our English Academy Faculty"
          titleBn="আল-কলম ইংলিশ একাডেমির সম্মানিত শিক্ষকবৃন্দ"
          description="Dedicated mentors guiding students at Al Qalam English Academy with clarity, care, and strong moral values."
          action={
            <Button asChild variant="outline">
              <Link href="/english-academy">
                Explore English Academy
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />

        <div className={layoutConfig.grid.fourCol}>
          {englishAcademyTeachers.map((teacher, index) => (
            <MotionReveal key={teacher.id} delay={index * 0.05}>
              <TeacherCard teacher={teacher} />
            </MotionReveal>
          ))}
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
