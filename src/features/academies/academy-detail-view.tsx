import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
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
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CampusVideoPlayer } from "@/components/shared/campus-video-player";
import { ProgramCard } from "@/components/shared/program-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { TeacherSlider } from "@/components/shared/teacher-slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { layoutConfig } from "@/config/layout.config";
import { getAcademyTheme } from "@/config/theme.config";
import { AcademyFaqSection } from "@/features/academies/academy-faq-section";
import { BangladeshReviewsSection } from "@/features/academies/bangladesh-reviews-section";
import { CampusFacilitiesSection } from "@/features/academies/campus-facilities-section";
import { CourseAudienceSection } from "@/features/academies/course-audience-section";
import { CourseModesSection } from "@/features/academies/course-modes-section";
import { LearningJourneySection } from "@/features/academies/learning-journey-section";
import { WhyLearnSection } from "@/features/academies/why-learn-section";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type {
  Academy,
  AcademyFaqItem,
  CampusFacility,
  CourseAudienceItem,
  CourseModeOption,
  LearningJourneyStep,
  Program,
  StudentReview,
  Teacher,
  WhyLearnContent,
} from "@/types/content";

interface AcademyDetailViewProps {
  academy: Academy;
  programs: Program[];
  teachers: Teacher[];
  reviews?: StudentReview[];
  journeySteps?: LearningJourneyStep[];
  audienceItems?: CourseAudienceItem[];
  courseModes?: CourseModeOption[];
  whyLearnContent?: WhyLearnContent;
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
  courseModes,
  whyLearnContent,
  facilities,
  faqs,
}: AcademyDetailViewProps) {
  const academyTheme = getAcademyTheme(academy.id);
  const whatsappHref = buildWhatsAppUrl(
    academy.whatsappNumber,
    `Assalamu Alaikum, I would like to inquire about admissions and programs at ${academy.name}.`
  );

  const isEnglishAcademy = academy.id === "english-academy";

  const quickFacts = [
    {
      icon: GraduationCap,
      label: isEnglishAcademy ? "কারা শিখতে পারবে" : "Student Levels",
      value: academy.ageGroup,
    },
    {
      icon: Languages,
      label: isEnglishAcademy ? "পাঠদান পদ্ধতি" : "Medium",
      value: academy.mediumOfInstruction,
    },
    {
      icon: Clock,
      label: isEnglishAcademy ? "ব্যাচ ও সময়সূচি" : "Schedule",
      value: academy.scheduleSummary,
    },
    {
      icon: MapPin,
      label: isEnglishAcademy ? "ক্যাম্পাস ঠিকানা" : "Campus",
      value: academy.address,
    },
  ];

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

      {/* Modern Unified About & Overview Section */}
      <SectionWrapper surface="subtle" withPattern>
        <div className="space-y-8">
          {/* Compact Breadcrumb & Academy Identity Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs items={[{ label: academy.name }]} />
            <Badge
              variant={academyTheme.badgeVariant}
              className={cn(isEnglishAcademy && "font-bengali")}
            >
              {academy.campusLabel}
            </Badge>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Story, Mission, Highlights & Direct Actions */}
            <div className="space-y-6 lg:col-span-6">
              <div className="space-y-2.5">
                <p className="font-bengali text-base font-semibold text-primary">
                  {isEnglishAcademy ? "আমাদের পরিচিতি" : academy.nameBn}
                </p>
                {isEnglishAcademy ? (
                  <h1 className="font-bengali text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                    <span className="text-hero-accent">{academy.nameBn}</span>{" "}
                    সম্পর্কে জানুন
                  </h1>
                ) : (
                  <h1 className="typography-h1 text-foreground">
                    About{" "}
                    <span className="text-hero-accent">{academy.name}</span>
                  </h1>
                )}
                <p
                  className={cn(
                    "typography-lead text-muted-foreground",
                    isEnglishAcademy && "font-bengali"
                  )}
                >
                  {academy.tagline}
                </p>
              </div>

              <div className="space-y-3.5">
                {academy.description.map((paragraph) => (
                  <p
                    key={paragraph}
                    className={cn(
                      "typography-body text-muted-foreground",
                      isEnglishAcademy && "font-bengali"
                    )}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Sleek Left-Bordered Mission Statement */}
              <div
                className={cn(
                  "rounded-xl border-l-4 border bg-card/90 p-5 shadow-xs",
                  academyTheme.borderAccentClass,
                  isEnglishAcademy ? "border-l-primary" : "border-l-secondary"
                )}
              >
                <div
                  className={cn(
                    "typography-caption font-semibold uppercase tracking-wider text-primary",
                    isEnglishAcademy && "font-bengali"
                  )}
                >
                  {isEnglishAcademy ? "আমাদের লক্ষ্য ও উদ্দেশ্য" : "Our Mission"}
                </div>
                <p
                  className={cn(
                    "mt-1.5 typography-small font-medium text-foreground/90 leading-relaxed",
                    isEnglishAcademy && "font-bengali"
                  )}
                >
                  {academy.mission}
                </p>
              </div>

              {/* Clean 2x2 Key Highlights */}
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {academy.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className={cn(
                      "flex items-start gap-2.5 rounded-xl border border-border/80 bg-card/85 p-3.5 typography-small text-foreground/90 shadow-xs",
                      isEnglishAcademy && "font-bengali"
                    )}
                  >
                    <CheckCircle2
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        academyTheme.iconTextClass
                      )}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {/* Primary Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  asChild
                  size="lg"
                  variant={isEnglishAcademy ? "default" : "secondary"}
                  className={cn(isEnglishAcademy && "font-bengali")}
                >
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="size-4" />
                    {isEnglishAcademy ? "WhatsApp-এ যোগাযোগ" : "WhatsApp Office"}
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className={cn(isEnglishAcademy && "font-bengali")}
                >
                  <Link href={`/contact?academy=${academy.id}`}>
                    {isEnglishAcademy ? "ভর্তি সম্পর্কে জানুন" : "Admissions Inquiry"}
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>

                {isEnglishAcademy && (
                  <Button
                    asChild
                    size="lg"
                    variant="ghost"
                    className="font-bengali text-primary"
                  >
                    <Link href="/admin/certificates">
                      <ShieldCheck className="size-4" />
                      সার্টিফিকেট
                    </Link>
                  </Button>
                )}
              </div>
            </div>

            {/* Right Column: Campus Video + 2x2 Quick Facts Bento + Compact Office Bar */}
            <div className="space-y-5 lg:col-span-6">
              {academy.heroVideo && (
                <div className="overflow-hidden rounded-2xl border border-border bg-card p-2.5 shadow-elevated">
                  <CampusVideoPlayer video={academy.heroVideo} />
                </div>
              )}

              {/* 2x2 Compact Quick Facts Bento Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {quickFacts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-start gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-xs"
                    >
                      <div
                        className={cn(
                          "flex size-9 shrink-0 items-center justify-center rounded-lg",
                          academyTheme.iconBgClass,
                          academyTheme.iconTextClass
                        )}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <div
                          className={cn(
                            "typography-caption font-semibold uppercase tracking-wider text-muted-foreground",
                            isEnglishAcademy && "font-bengali"
                          )}
                        >
                          {fact.label}
                        </div>
                        <div
                          className={cn(
                            "typography-small font-medium text-foreground leading-snug",
                            isEnglishAcademy && "font-bengali"
                          )}
                        >
                          {fact.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Streamlined Direct Office Contact Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border/80 bg-card px-5 py-3.5 shadow-xs typography-small">
                <a
                  href={`tel:${academy.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 font-semibold text-foreground transition-standard hover:text-primary"
                >
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  <span>{academy.phone}</span>
                </a>
                <a
                  href={`mailto:${academy.email}`}
                  className="inline-flex items-center gap-2 text-muted-foreground transition-standard hover:text-primary break-all"
                >
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  <span>{academy.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Academy-Specific Programs */}
      {programs.length > 0 && (
        <SectionWrapper surface="default">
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

      {/* Offline (Preferred) & Online Course Modes Showcase */}
      {courseModes && courseModes.length > 0 && (
        <CourseModesSection
          modes={courseModes}
          whatsappNumber={academy.whatsappNumber}
        />
      )}

      {/* Why Learn With Us — Strict 25-Student Offline Batch Policy */}
      {whyLearnContent && (
        <WhyLearnSection
          content={whyLearnContent}
          whatsappNumber={academy.whatsappNumber}
        />
      )}

      {/* Who This Course Is For ("কাদের জন্য আমাদের এই কোর্স?") */}
      {audienceItems && audienceItems.length > 0 && (
        <CourseAudienceSection items={audienceItems} />
      )}

      {/* Interactive Rotary Dial Learning Journey (Al Qalam English Academy) */}
      {journeySteps && journeySteps.length > 0 && (
        <LearningJourneySection steps={journeySteps} />
      )}

      {/* Academy-Specific Faculty Slider */}
      <SectionWrapper>
        <SectionHeading
          eyebrow="Dedicated Faculty"
          title={`Teachers at ${academy.name}`}
          description={`Faculty team dedicated exclusively to ${academy.name}. Official designations and credentials will be updated upon administrative verification.`}
        />
        <TeacherSlider teachers={teachers} />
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
