import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CTASection } from "@/components/sections/cta-section";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { layoutConfig } from "@/config/layout.config";
import { ValuesSection } from "@/features/home/values-section";
import {
  getAcademies,
  getInstitutionValues,
  getSiteConfig,
} from "@/lib/data-service";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the shared mission, educational philosophy, and two dedicated academies of Al Qalam Educational Institutions.",
};

const aboutFaqs = [
  {
    id: "faq-1",
    question:
      "How are Al Qalam English Academy and Madrasatul Qalam organized?",
    answer:
      "They operate as two clearly structured institutional wings under Al Qalam Educational Institutions—each with its own curriculum, faculty team, schedules, and office contact so families receive focused academic guidance.",
  },
  {
    id: "faq-2",
    question: "Are the schedules and profiles on this website final?",
    answer:
      "This public website is currently in its mock-data preview phase. Official founding history, accreditation details, teacher credentials, and admission calendars will be published once verified by administration.",
  },
  {
    id: "faq-3",
    question: "How can parents inquire about admissions?",
    answer:
      "Parents can visit our Contact page to reach either Al Qalam English Academy or Madrasatul Qalam directly by phone, email, or WhatsApp.",
  },
];

export default function AboutPage() {
  const site = getSiteConfig();
  const academies = getAcademies();
  const values = getInstitutionValues();

  return (
    <>
      <PageHeader
        eyebrow="About Our Institutions"
        title="United by Purpose, Dedicated in Practice"
        titleBn="আল-কলম এডুকেশনাল ইনস্টিটিউশনস পরিচিতি"
        description="Discover the shared educational vision that guides both Al Qalam English Academy and Madrasatul Qalam."
        breadcrumbs={[{ label: "About" }]}
      />

      <SectionWrapper>
        <div className="space-y-8">
          <DemoDataBanner message={site.establishedNote} />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="typography-eyebrow text-primary">
                Institutional Vision
              </div>
              <h2 className="typography-h2 text-foreground">
                Harmonizing Knowledge, Character, and Community Service
              </h2>
              <p className="typography-body text-muted-foreground">
                Named after <em>Al-Qalam</em> (The Pen)—a timeless symbol of
                learning, clarity, and responsibility—Al Qalam Educational
                Institutions was envisioned to serve families seeking trustworthy
                academic excellence rooted in Islamic moral character.
              </p>
              <p className="typography-body text-muted-foreground">
                By maintaining two specialized tracks—{" "}
                <strong>Al Qalam English Academy</strong> for contemporary
                English-medium studies and <strong>Madrasatul Qalam</strong> for
                authentic Quranic and Islamic scholarship—each student receives
                focused instruction without compromising depth or discipline.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button asChild>
                  <Link href="/english-academy">
                    English Academy
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link href="/madrasatul-qalam">
                    Madrasatul Qalam
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-muted shadow-card">
                <Image
                  src="/images/campus-hero.jpg"
                  alt="Architectural view of Al Qalam Educational Institutions campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <ValuesSection values={values} />

      {/* Side-by-Side Academy Overview */}
      <SectionWrapper>
        <SectionHeading
          eyebrow="Two Specialized Wings"
          title="Clear Distinction Between Our Two Academies"
          description="Each academy maintains its own faculty, curriculum, and direct administrative office."
          align="center"
        />
        <div className={layoutConfig.grid.twoCol}>
          {academies.map((academy) => (
            <Card key={academy.id}>
              <CardHeader>
                <p className="font-bengali typography-small font-medium text-primary">
                  {academy.nameBn}
                </p>
                <CardTitle>{academy.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="typography-small text-muted-foreground leading-relaxed">
                  {academy.mission}
                </p>
                <div className="space-y-1.5 rounded-md bg-muted/50 p-4 typography-caption text-foreground/90">
                  <div>
                    <strong>Medium:</strong> {academy.mediumOfInstruction}
                  </div>
                  <div>
                    <strong>Levels:</strong> {academy.ageGroup}
                  </div>
                  <div>
                    <strong>Location:</strong> {academy.campusLabel}
                  </div>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href={`/${academy.slug}`}>
                    Visit {academy.shortName} Page
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* Frequently Asked Questions */}
      <SectionWrapper surface="subtle" containerSize="narrow">
        <SectionHeading
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          align="center"
        />
        <Card>
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {aboutFaqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
