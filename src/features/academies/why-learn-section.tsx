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
import { buildWhatsAppUrl } from "@/lib/utils";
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
        className="mb-8"
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Spotlight: Strictly 25-Seat Offline Batch Policy (Matched Light Emerald & Gold Card) */}
        <MotionReveal className="lg:col-span-5">
          <Card className="overflow-hidden border-2 border-primary/40 bg-card shadow-elevated ring-1 ring-primary/10">
            {/* Top Brand Accent Strip matching CourseModesSection */}
            <div className="h-1.5 w-full bg-gradient-to-r from-primary via-accent to-primary" />

            <CardContent className="space-y-4 p-5 sm:p-6">
              <Badge
                variant="accent"
                className="font-bengali w-fit px-3 py-0.5 text-xs font-semibold"
              >
                {content.spotlightBadgeBn}
              </Badge>

              {/* Focal Stat + Headline */}
              <div className="flex items-center gap-4">
                <div className="flex shrink-0 flex-col items-center justify-center rounded-xl border border-primary/25 bg-primary/10 px-4 py-2.5 text-center">
                  <span className="font-bengali text-4xl font-extrabold leading-none text-primary sm:text-5xl">
                    {content.maxSeatsBn}
                  </span>
                  <span className="mt-1 font-bengali text-xs font-semibold text-primary">
                    জন / ব্যাচ
                  </span>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bengali text-lg font-bold leading-snug text-foreground">
                    {content.spotlightHeadlineBn}
                  </h3>
                  <p className="font-bengali typography-caption text-muted-foreground leading-relaxed">
                    {content.spotlightSummaryBn}
                  </p>
                </div>
              </div>

              {/* Compact 5x5 = 25 Seat Matrix */}
              <div className="rounded-lg border border-primary/20 bg-surface-subtle p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-bengali typography-caption font-semibold text-primary">
                    ২৫ আসনের নিবিড় ক্লাসরুম মডেল
                  </span>
                  <span className="font-bengali typography-caption text-muted-foreground">
                    সবার জন্য সমান মনোযোগ
                  </span>
                </div>
                <div
                  className="grid grid-cols-5 gap-1.5"
                  aria-label="প্রতিটি অফলাইন ব্যাচে ২৫টি নির্ধারিত আসনের চিত্র"
                >
                  {seatNumbers.map((seat) => (
                    <div
                      key={seat}
                      className="flex h-6 items-center justify-center rounded border border-primary/25 bg-card typography-caption font-semibold text-primary shadow-xs"
                    >
                      {seat}
                    </div>
                  ))}
                </div>
              </div>

              {/* Compact Comparison & Direct Action */}
              <div className="space-y-3 border-t border-border/70 pt-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-bengali typography-caption">
                  <span className="text-muted-foreground line-through">
                    {content.comparisonOthersBn}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                    <CheckCircle2 className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                    {content.comparisonOursBn}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button asChild size="sm" className="font-bengali">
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
                    className="font-bengali"
                  >
                    <Link href="/contact">
                      ভর্তি তথ্য
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </MotionReveal>

        {/* Right Column: 4 Core Advantages in a Compact Balanced 2x2 Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {content.reasons.map((reason, index) => {
            const Icon = iconMap[reason.iconName];
            return (
              <MotionReveal key={reason.id} delay={index * 0.05}>
                <Card className="group flex h-full flex-col border-border/85 bg-card transition-standard hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md">
                  <CardHeader className="space-y-2.5 p-5 pb-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-standard group-hover:bg-primary group-hover:text-primary-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-bengali rounded-full bg-primary/10 px-2.5 py-0.5 typography-caption font-semibold text-primary">
                        ধাপ {reason.stepBn}
                      </span>
                    </div>
                    <CardTitle className="font-bengali text-lg leading-snug">
                      {reason.titleBn}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-5 pt-0">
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
