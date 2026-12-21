import Link from "next/link";
import { ArrowRight, CalendarDays, Pin } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { AcademyCard } from "@/components/shared/academy-card";
import { ActivityCard } from "@/components/shared/activity-card";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { NewsCard } from "@/components/shared/news-card";
import { ProgramCard } from "@/components/shared/program-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { TeacherCard } from "@/components/shared/teacher-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { layoutConfig } from "@/config/layout.config";
import { HeroSection } from "@/features/home/hero-section";
import { ValuesSection } from "@/features/home/values-section";
import {
  getAcademies,
  getAcademyScopeLabel,
  getActivities,
  getFeaturedPrograms,
  getInstitutionValues,
  getNewsArticles,
  getNotices,
  getTeachers,
} from "@/lib/data-service";
import { formatDisplayDate } from "@/lib/utils";

export default function HomePage() {
  const academies = getAcademies();
  const values = getInstitutionValues();
  const featuredPrograms = getFeaturedPrograms(4);
  const englishAcademyTeachers = getTeachers("english-academy");
  const activities = getActivities().slice(0, 3);
  const notices = getNotices().slice(0, 3);
  const articles = getNewsArticles().slice(0, 3);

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

      {/* Latest Notices & News */}
      <SectionWrapper>
        <SectionHeading
          eyebrow="Announcements & Updates"
          title="Latest Notices & News"
          titleBn="সাম্প্রতিক নোটিশ ও সংবাদ"
          description="Stay informed with sample institutional notices, academic schedules, and campus stories."
          action={
            <Button asChild variant="outline">
              <Link href="/news">
                All News &amp; Notices
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />

        {/* Pinned / Latest Notices Strip */}
        <div className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {notices.map((notice) => (
            <Card key={notice.id} className="hover:shadow-md">
              <CardContent className="space-y-3 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {notice.isPinned && (
                      <Badge variant="warning">
                        <Pin className="size-3" />
                        Pinned
                      </Badge>
                    )}
                    <Badge variant="muted">
                      {getAcademyScopeLabel(notice.academyScope)}
                    </Badge>
                  </div>
                  <span className="inline-flex items-center gap-1 typography-caption text-muted-foreground">
                    <CalendarDays className="size-3 text-primary" />
                    {formatDisplayDate(notice.publishedAt)}
                  </span>
                </div>
                <h3 className="typography-h4 text-foreground">
                  <Link
                    href={`/news/notices/${notice.slug}`}
                    className="transition-standard hover:text-primary"
                  >
                    {notice.title}
                  </Link>
                </h3>
                <p className="typography-caption text-muted-foreground line-clamp-2">
                  {notice.summary}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* News Articles Grid */}
        <div className={layoutConfig.grid.threeCol}>
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </SectionWrapper>

      {/* Campus Activities Preview */}
      <SectionWrapper surface="subtle">
        <SectionHeading
          eyebrow="Student Life"
          title="Activities & Campus Events"
          titleBn="সহ-শিক্ষা কার্যক্রম ও অনুষ্ঠানসমূহ"
          description="Thoughtful academic, Quranic, and community gatherings that nurture student confidence and fellowship."
          action={
            <Button asChild variant="outline">
              <Link href="/activities">
                Explore Activities
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          }
        />

        <div className={layoutConfig.grid.threeCol}>
          {activities.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
