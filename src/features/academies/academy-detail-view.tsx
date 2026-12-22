import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { CampusVideoPlayer } from "@/components/shared/campus-video-player";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { ProgramCard } from "@/components/shared/program-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { TeacherCard } from "@/components/shared/teacher-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { layoutConfig } from "@/config/layout.config";
import { getAcademyTheme } from "@/config/theme.config";
import { AcademyFaqSection } from "@/features/academies/academy-faq-section";
import { BangladeshReviewsSection } from "@/features/academies/bangladesh-reviews-section";
import { CampusFacilitiesSection } from "@/features/academies/campus-facilities-section";
import { CourseAudienceSection } from "@/features/academies/course-audience-section";
import { LearningJourneySection } from "@/features/academies/learning-journey-section";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type {
  Academy,
  AcademyFaqItem,
  CampusFacility,
  CourseAudienceItem,
  LearningJourneyStep,
  Program,
  StudentReview,
  Teacher,
} from "@/types/content";

interface AcademyDetailViewProps {
  academy: Academy;
  programs: Program[];
  teachers: Teacher[];
  reviews?: StudentReview[];
  journeySteps?: LearningJourneyStep[];
  audienceItems?: CourseAudienceItem[];
  facilities?: CampusFacility[];
  faqs?: AcademyFaqItem[];
}

export function AcademyDetailView({
  academy,
  programs,
  teachers,
  reviews,
  journeySteps,
  audienceItems,
  facilities,
  faqs,
}: AcademyDetailViewProps) {
  const academyTheme = getAcademyTheme(academy.id);
  const whatsappHref = buildWhatsAppUrl(
    academy.whatsappNumber,
    `Assalamu Alaikum, I would like to inquire about admissions and programs at ${academy.name}.`
  );

  return (
    <>
      {/* Full-Width Academy Hero Banner Directly Below Navbar */}
      <section
        aria-label={`${academy.name} Banner`}
        className="w-full border-b border-border bg-secondary"
      >
        <Image
          src={academy.heroImage.src}
          alt={academy.heroImage.alt}
          width={1600}
          height={900}
          priority
          sizes="100vw"
          className="block h-auto w-full"
        />
      </section>

      <PageHeader
        eyebrow="Dedicated Institutional Wing"
        title={academy.name}
        titleBn={academy.nameBn}
        description={academy.tagline}
        badgeLabel={academy.campusLabel}
        badgeVariant={academyTheme.badgeVariant}
        breadcrumbs={[{ label: academy.name }]}
      />

      {/* Overview & Separate Office Summary */}
      <SectionWrapper>
        <div className="space-y-8">
          <DemoDataBanner message={academy.verificationNote} />

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {academy.heroVideo && (
                <div className="overflow-hidden rounded-xl border border-border bg-card p-2 shadow-card">
                  <CampusVideoPlayer video={academy.heroVideo} />
                </div>
              )}

              <div className="space-y-4">
                <h2 className="typography-h2 text-foreground">
                  About {academy.name}
                </h2>
                {academy.description.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="typography-body text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <Card className={cn("border", academyTheme.borderAccentClass, academyTheme.surfaceTintClass)}>
                <CardHeader>
                  <CardTitle className="text-xl">Academic Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="typography-body text-foreground/90">
                    {academy.mission}
                  </p>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <h3 className="typography-h3 text-foreground">Key Highlights</h3>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {academy.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 rounded-lg border border-border bg-card p-3.5 typography-small text-foreground/90"
                    >
                      <CheckCircle2
                        className={cn("mt-0.5 size-4 shrink-0", academyTheme.iconTextClass)}
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Dedicated Academy Facts & Direct Contact Card */}
            <aside className="space-y-6 lg:col-span-5">
              <Card className="overflow-hidden">
                <div className={cn("h-1.5 w-full", academyTheme.accentBarClass)} />
                <CardHeader>
                  <CardTitle className="text-xl">
                    Academy Quick Facts (Sample)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 typography-small">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <div className="font-semibold text-foreground">
                        Student Levels
                      </div>
                      <div className="text-muted-foreground">
                        {academy.ageGroup}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Languages className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <div className="font-semibold text-foreground">
                        Medium of Instruction
                      </div>
                      <div className="text-muted-foreground">
                        {academy.mediumOfInstruction}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <div className="font-semibold text-foreground">
                        Typical Schedule
                      </div>
                      <div className="text-muted-foreground">
                        {academy.scheduleSummary}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <div className="font-semibold text-foreground">
                        Campus Location
                      </div>
                      <div className="text-muted-foreground">
                        {academy.address}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">
                    Direct Office Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 typography-small">
                  <a
                    href={`tel:${academy.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3 font-medium text-foreground transition-standard hover:text-primary"
                  >
                    <Phone className="size-4 text-primary" />
                    {academy.phone}
                  </a>
                  <a
                    href={`mailto:${academy.email}`}
                    className="flex items-center gap-3 font-medium text-foreground transition-standard hover:text-primary break-all"
                  >
                    <Mail className="size-4 text-primary" />
                    {academy.email}
                  </a>

                  <div className="flex flex-col gap-2.5 pt-3">
                    <Button
                      asChild
                      variant={
                        academy.id === "english-academy"
                          ? "default"
                          : "secondary"
                      }
                    >
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="size-4" />
                        WhatsApp {academy.shortName}
                      </a>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href={`/contact?academy=${academy.id}`}>
                        Open Inquiry Form
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {academy.id === "english-academy" && (
                <Card className="border-primary/25 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
                      QR-Verified Certificates
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 typography-small">
                    <p className="text-muted-foreground">
                      Every certificate carries a QR code and a unique number that anyone can check online.
                    </p>
                    <Button asChild variant="default" className="w-full">
                      <Link href="/admin/certificates">
                        Issue &amp; Manage Certificates
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </aside>
          </div>
        </div>
      </SectionWrapper>

      {/* Academy-Specific Programs */}
      {programs.length > 0 && (
        <SectionWrapper surface="subtle">
          <SectionHeading
            eyebrow={`${academy.shortName} Curriculum`}
            title={`Programs at ${academy.name}`}
            description={`Structured academic tracks offered exclusively within ${academy.name}.`}
          />
          <div className={layoutConfig.grid.twoCol}>
            {programs.map((program) => (
              <ProgramCard
                key={program.id}
                program={program}
                showAcademyBadge={false}
              />
            ))}
          </div>
        </SectionWrapper>
      )}

      {/* Who This Course Is For ("কাদের জন্য আমাদের এই কোর্স?") */}
      {audienceItems && audienceItems.length > 0 && (
        <CourseAudienceSection items={audienceItems} />
      )}

      {/* Interactive Rotary Dial Learning Journey (Al Qalam English Academy) */}
      {journeySteps && journeySteps.length > 0 && (
        <LearningJourneySection steps={journeySteps} />
      )}

      {/* Academy-Specific Faculty */}
      <SectionWrapper>
        <SectionHeading
          eyebrow="Dedicated Faculty"
          title={`Teachers at ${academy.name}`}
          description={`Faculty team dedicated exclusively to ${academy.name}. Official designations and credentials will be updated upon administrative verification.`}
        />
        <div
          className={
            teachers.length === 2
              ? layoutConfig.grid.fourCol
              : layoutConfig.grid.threeCol
          }
        >
          {teachers.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </div>
      </SectionWrapper>

      {/* Interactive Bangladesh Map + Student Reviews (Al Qalam English Academy) */}
      {reviews && reviews.length > 0 && (
        <BangladeshReviewsSection reviews={reviews} />
      )}

      {/* Campus & Residential Facilities (Al Qalam English Academy) */}
      {facilities && facilities.length > 0 && (
        <CampusFacilitiesSection facilities={facilities} />
      )}

      {/* Academy-Specific FAQ Accordion */}
      {faqs && faqs.length > 0 && (
        <AcademyFaqSection
          faqs={faqs}
          whatsappNumber={academy.whatsappNumber}
          academyName={academy.name}
        />
      )}

      <CTASection
        title={`Have Questions About ${academy.name}?`}
        description={`Reach out directly to the ${academy.name} office for verified admission timelines, curriculum guides, and campus appointments.`}
        primaryCtaHref={`/contact?academy=${academy.id}`}
        whatsappNumber={academy.whatsappNumber}
        whatsappMessage={`Assalamu Alaikum, I would like information about ${academy.name}.`}
      />
    </>
  );
}
