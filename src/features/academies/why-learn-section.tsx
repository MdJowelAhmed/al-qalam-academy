import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  SearchCheck,
  Users,
  Wrench,
} from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { themeConfig } from "@/config/theme.config";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { WhyLearnContent } from "@/types/content";

const iconMap = {
  clock: Clock,
  "search-check": SearchCheck,
  wrench: Wrench,
  users: Users,
};

interface WhyLearnSectionProps {
  content: WhyLearnContent;
  whatsappNumber: string;
}

export function WhyLearnSection({
  content,
  whatsappNumber,
}: WhyLearnSectionProps) {
  const seatNumbers = Array.from({ length: content.maxSeats }, (_, i) => i + 1);
  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    "আসসালামু আলাইকুম, আমি আল-কলম ইংলিশ একাডেমির ২৫ আসনের অফলাইন ব্যাচে ভর্তি ও আসন সংখ্যা সম্পর্কে জানতে চাই।"
  );

  return (
    <SectionWrapper surface="subtle" withPattern>
      <SectionHeading
        eyebrow="আমাদের বিশেষত্ব"
        title="আপনি আমাদের কাছেই কেন ইংরেজি শিখবেন?"
        description="অতিরিক্ত শিক্ষার্থী নিয়ে ভিড়ভাট্টা ক্লাস নয়—আমরা প্রতিটি অফলাইন ব্যাচে সর্বোচ্চ মাত্র ২৫ জন শিক্ষার্থী নিই, যাতে প্রত্যেকের সমস্যা আলাদাভাবে চিহ্নিত করে কার্যকর সমাধান দেওয়া যায়।"
        align="center"
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Spotlight: Strictly 25-Seat Offline Batch Policy */}
        <MotionReveal className="lg:col-span-5">
          <div
            className={cn(
              "relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-primary/25 bg-secondary p-6 text-secondary-foreground shadow-elevated sm:p-8",
              themeConfig.patterns.geometricOverlayClass
            )}
          >
            <div className="relative z-10 space-y-6">
              <Badge
                variant="accent"
                className="font-bengali w-fit px-3 py-1 text-xs font-semibold"
              >
                {content.spotlightBadgeBn}
              </Badge>

              {/* Big Focal Stat */}
              <div className="flex items-end gap-3">
                <span className="font-bengali text-6xl font-extrabold leading-none text-accent sm:text-7xl">
                  {content.maxSeatsBn}
                </span>
                <div className="pb-1 space-y-0.5">
                  <div className="font-bengali text-lg font-bold text-secondary-foreground">
                    জন শিক্ষার্থী
                  </div>
                  <div className="font-bengali typography-caption text-secondary-foreground/75">
                    প্রতি অফলাইন ব্যাচে সর্বোচ্চ
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-bengali text-xl font-bold leading-snug text-secondary-foreground">
                  {content.spotlightHeadlineBn}
                </h3>
                <p className="font-bengali typography-small text-secondary-foreground/80 leading-relaxed">
                  {content.spotlightSummaryBn}
                </p>
              </div>

              {/* Visual 5x5 = 25 Seat Matrix */}
              <div className="rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-4">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <span className="font-bengali typography-caption font-semibold text-accent">
                    ২৫ আসনের নিবিড় ক্লাসরুম মডেল
                  </span>
                  <span className="font-bengali typography-caption text-secondary-foreground/75">
                    সবার জন্য সমান মনোযোগ
                  </span>
                </div>
                <div
                  className="grid grid-cols-5 gap-2"
                  aria-label="প্রতিটি অফলাইন ব্যাচে ২৫টি নির্ধারিত আসনের চিত্র"
                >
                  {seatNumbers.map((seat) => (
                    <div
                      key={seat}
                      className="flex h-8 items-center justify-center rounded-md border border-accent/35 bg-accent/15 typography-caption font-semibold text-accent"
                    >
                      {seat}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Comparison & Direct Action */}
            <div className="relative z-10 mt-6 space-y-4 border-t border-secondary-foreground/15 pt-5">
              <div className="space-y-1.5 font-bengali typography-caption">
                <div className="flex items-center justify-between text-secondary-foreground/65 line-through">
                  <span>{content.comparisonOthersBn}</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-accent">
                  <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                  <span>{content.comparisonOursBn}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button asChild variant="accent" size="sm" className="font-bengali">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="size-4" />
                    আসন নিশ্চিত করুন
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="font-bengali border-secondary-foreground/25 bg-secondary-foreground/10 text-secondary-foreground hover:bg-secondary-foreground/20 hover:text-secondary-foreground"
                >
                  <Link href="/contact">
                    ভর্তি তথ্য
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* Right Column: 4 Core Advantages of the 25-Student Limit */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
          {content.reasons.map((reason, index) => {
            const Icon = iconMap[reason.iconName];
            return (
              <MotionReveal key={reason.id} delay={index * 0.06}>
                <Card className="group flex h-full flex-col border-border/85 bg-card transition-standard hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md">
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-standard group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-bengali typography-caption font-bold text-primary/70">
                        ধাপ {reason.stepBn}
                      </span>
                    </div>
                    <CardTitle className="font-bengali text-xl leading-snug">
                      {reason.titleBn}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                      {reason.descriptionBn}
                    </p>
                  </CardContent>
                </Card>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
