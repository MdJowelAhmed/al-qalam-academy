"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { GraduationCap, Quote, Star } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { animationEasings } from "@/config/animation.config";
import { cn } from "@/lib/utils";
import type { StudentReview } from "@/types/content";

interface BangladeshReviewsSectionProps {
  reviews: StudentReview[];
}

const VISIBLE_COUNT = 12;
const SWAP_COUNT = 2;
const ROTATE_INTERVAL_MS = 4000;

function getInitials(name: string): string {
  const clean = name.replace(/\s*\((Sample|নমুনা)\)\s*/gi, "").trim();
  const parts = clean.split(/\s+/);
  const firstChar = (word: string) => Array.from(word)[0] ?? "";
  return parts.length >= 2
    ? `${firstChar(parts[0])}${firstChar(parts[1])}`.toUpperCase()
    : Array.from(clean).slice(0, 2).join("").toUpperCase();
}

export function BangladeshReviewsSection({
  reviews,
}: BangladeshReviewsSectionProps) {
  const total = reviews.length;
  const visibleLimit = Math.min(VISIBLE_COUNT, total);

  // Rolling window start offset: advances by +2 every 2 seconds so 2 old district
  // cards smoothly exit and 2 brand-new district cards smoothly enter at NEW locations!
  const [windowStart, setWindowStart] = React.useState(0);
  const [isCardHovered, setIsCardHovered] = React.useState(false);
  const [selectedReviewId, setSelectedReviewId] = React.useState<string>(
    reviews[3]?.id ?? reviews[0]?.id ?? ""
  );

  React.useEffect(() => {
    if (isCardHovered || total <= visibleLimit) return;

    const timer = window.setInterval(() => {
      setWindowStart((prev) => (prev + SWAP_COUNT) % total);
    }, ROTATE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isCardHovered, total, visibleLimit]);

  if (total === 0) return null;

  // Build the current 12 visible reviews from the rolling window
  const visibleReviews: StudentReview[] = [];
  for (let i = 0; i < visibleLimit; i += 1) {
    visibleReviews.push(reviews[(windowStart + i) % total]);
  }
  const visibleIds = new Set(visibleReviews.map((r) => r.id));

  const activeReview =
    reviews.find((r) => r.id === selectedReviewId) ??
    visibleReviews[0] ??
    reviews[0];

  return (
    <SectionWrapper id="student-reviews" surface="default" containerSize="wide">
      <SectionHeading
        eyebrow="সারাদেশের শিক্ষার্থীদের রিভিউ"
        title="বাংলাদেশের বিভিন্ন জেলার শিক্ষার্থীদের অভিজ্ঞতা"
        description={`সারাদেশের ${total}টি জেলার শিক্ষার্থীদের বাস্তব অনুভূতি—প্রতি ৪ সেকেন্ড পরপর ২টি রিভিউ স্মুথভাবে পরিবর্তন হয়ে নতুন জেলায় প্রদর্শিত হয়।`}
        align="center"
      />

      <DemoDataBanner
        className="mx-auto mb-8 max-w-4xl"
        message="নমুনা শিক্ষার্থী রিভিউ: ম্যাপে প্রদর্শিত শিক্ষার্থী রিভিউগুলো ডেমো হিসেবে রাখা হয়েছে; যাচাইকৃত রিভিউ যুক্ত হলে তা আপডেট করা হবে।"
      />

      {/* Full-Width Frameless Map Stage */}
      <div className="relative w-full">
        {/* Desktop Large Map — 12 Active District Cards Smoothly Migrating Across 22 Districts */}
        <div className="hidden w-full lg:block">
          <div className="relative mx-auto aspect-[685/741] w-full max-w-[940px]">
            <Image
              src="/images/bangladesh-map.png"
              alt="Detailed 64-district map of Bangladesh showing Al Qalam English Academy student locations"
              fill
              sizes="(max-width: 1024px) 100vw, 940px"
              className="select-none object-contain"
            />

            {/* Subtle Background Footprint Dots for All 22 Districts */}
            {reviews.map((review) => {
              const isVisible = visibleIds.has(review.id);
              const isSelected = review.id === activeReview.id;
              return (
                <button
                  key={`dot-${review.id}`}
                  type="button"
                  aria-label={`Select review by ${review.studentName}`}
                  onClick={() => setSelectedReviewId(review.id)}
                  style={{
                    left: `${review.mapX}%`,
                    top: `${review.mapY}%`,
                  }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-none",
                    isSelected ? "z-30" : isVisible ? "z-20" : "z-10"
                  )}
                >
                  {isSelected && (
                    <span className="absolute -inset-2 animate-ping rounded-full bg-accent/45" />
                  )}
                  <span
                    className={cn(
                      "block rounded-full border-2 border-card transition-all duration-300",
                      isSelected
                        ? "size-4 bg-accent ring-2 ring-primary/40 shadow-sm"
                        : isVisible
                          ? "size-3 bg-primary shadow-xs"
                          : "size-2 bg-primary/35 hover:bg-primary/70"
                    )}
                  />
                </button>
              );
            })}

            {/* Animated 12 Visible Review Cards — 2 Smoothly Exit, 2 Smoothly Enter at NEW Districts */}
            <AnimatePresence>
              {visibleReviews.map((review) => {
                const isSelected = review.id === activeReview.id;
                const shortName = review.studentName.replace(" (Sample)", "");

                return (
                  <motion.div
                    key={review.id}
                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      transition: {
                        duration: 0.95,
                        delay: 0.45,
                        ease: animationEasings.standard,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                      y: -10,
                      transition: {
                        duration: 0.9,
                        ease: animationEasings.standard,
                      },
                    }}
                    style={{
                      left: `${review.mapX}%`,
                      top: `${review.mapY}%`,
                    }}
                    className={cn(
                      "pointer-events-none absolute -translate-x-1/2 -translate-y-1/2",
                      isSelected ? "z-40" : "z-20 hover:z-40"
                    )}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setIsCardHovered(true)}
                      onMouseLeave={() => setIsCardHovered(false)}
                      onClick={() => setSelectedReviewId(review.id)}
                      className={cn(
                        "pointer-events-auto absolute bottom-3.5 left-1/2 w-52 -translate-x-1/2 rounded-xl border bg-card/95 p-2.5 text-left shadow-md backdrop-blur-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isSelected
                          ? "border-primary shadow-elevated ring-2 ring-primary/25"
                          : "border-border/80 hover:border-primary/50 hover:shadow-lg"
                      )}
                    >
                      <div className="mb-1 flex items-center justify-between gap-1">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span
                            className={cn(
                              "flex size-4 shrink-0 items-center justify-center rounded-full font-bengali text-[8px] font-bold",
                              isSelected
                                ? "bg-primary text-primary-foreground"
                                : "bg-secondary text-secondary-foreground"
                            )}
                          >
                            {getInitials(review.studentName)}
                          </span>
                          <span className="truncate font-bengali text-[10.5px] font-semibold text-foreground">
                            {shortName}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "shrink-0 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold",
                            isSelected
                              ? "bg-accent/25 text-accent-foreground"
                              : "bg-primary/10 text-primary"
                          )}
                        >
                          {review.batchName}
                        </span>
                      </div>
                      <p className="line-clamp-4 font-bengali text-[10px] leading-snug text-muted-foreground">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Expanded Full Review Card Below the Map (Shows Complete Review on Click) */}
          <div className="mx-auto mt-6 w-full max-w-2xl">
            <div className="rounded-2xl border border-primary/25 bg-card px-6 py-5 shadow-md">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {getInitials(activeReview.studentName)}
                  </span>
                  <div className="typography-small font-bold text-foreground leading-tight">
                    {activeReview.studentName}
                  </div>
                  <Badge variant="accent">
                    <GraduationCap className="size-3.5" />
                    {activeReview.batchName}
                  </Badge>
                </div>

                <div
                  className="flex items-center gap-0.5 text-accent"
                  aria-label={`${activeReview.rating} out of 5 stars`}
                >
                  {Array.from({ length: activeReview.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="size-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Quote
                  className="mt-0.5 size-5 shrink-0 text-primary/35"
                  aria-hidden="true"
                />
                <p className="font-bengali typography-body text-foreground/90 leading-relaxed">
                  &ldquo;{activeReview.quote}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tablet & Mobile View: Transparent Bangladesh Map + Expanded Card + Rotating 12 Cards */}
        <div className="space-y-5 lg:hidden">
          <div className="relative mx-auto aspect-[685/741] w-full max-w-sm">
            <Image
              src="/images/bangladesh-map.png"
              alt="Detailed 64-district map of Bangladesh"
              fill
              sizes="384px"
              className="select-none object-contain"
            />
            {reviews.map((review) => {
              const isVisible = visibleIds.has(review.id);
              const isSelected = review.id === activeReview.id;
              return (
                <button
                  key={`m-dot-${review.id}`}
                  type="button"
                  aria-label={`Select ${review.studentName}`}
                  onClick={() => setSelectedReviewId(review.id)}
                  style={{
                    left: `${review.mapX}%`,
                    top: `${review.mapY}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <span
                    className={cn(
                      "block rounded-full border-2 border-card transition-all duration-300",
                      isSelected
                        ? "size-4 bg-accent ring-2 ring-primary/40"
                        : isVisible
                          ? "size-3 bg-primary"
                          : "size-2 bg-primary/35"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-primary/25 bg-card p-5 shadow-md">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="typography-small font-bold text-foreground">
                {activeReview.studentName}
              </span>
              <Badge variant="accent">{activeReview.batchName}</Badge>
            </div>
            <p className="font-bengali typography-small text-foreground/90 leading-relaxed">
              &ldquo;{activeReview.quote}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {visibleReviews.map((review) => {
              const isSelected = review.id === activeReview.id;
              const shortName = review.studentName.replace(" (Sample)", "");
              return (
                <motion.button
                  key={review.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    ease: animationEasings.standard,
                  }}
                  onClick={() => setSelectedReviewId(review.id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-colors cursor-pointer",
                    isSelected
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border bg-card hover:border-primary/40"
                  )}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="typography-caption font-semibold text-foreground">
                      {shortName}
                    </span>
                    <Badge
                      variant={isSelected ? "accent" : "muted"}
                      className="px-2 py-0.5"
                    >
                      {review.batchName}
                    </Badge>
                  </div>
                  <p className="line-clamp-4 font-bengali typography-caption text-muted-foreground leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
