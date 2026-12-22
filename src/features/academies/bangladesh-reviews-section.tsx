"use client";

import * as React from "react";
import Image from "next/image";
import { GraduationCap, Quote, Star } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { StudentReview } from "@/types/content";

interface BangladeshReviewsSectionProps {
  reviews: StudentReview[];
}

/**
 * Exact district pin positions (% on the 685x741 `bangladesh-map.png` image)
 * and staggered pill offsets so all 12 floating student pills sit cleanly
 * on the Bangladesh map without overlapping.
 */
const MAP_PIN_LAYOUT: Record<
  string,
  { pinX: number; pinY: number; pillAlign: "left" | "right" | "top" }
> = {
  "rev-ea-dinajpur": { pinX: 18, pinY: 16, pillAlign: "left" },
  "rev-ea-rangpur": { pinX: 29, pinY: 18, pillAlign: "right" },
  "rev-ea-bogura": { pinX: 30, pinY: 32, pillAlign: "left" },
  "rev-ea-rajshahi": { pinX: 17, pinY: 37, pillAlign: "left" },
  "rev-ea-mymensingh": { pinX: 46, pinY: 33, pillAlign: "top" },
  "rev-ea-sylhet": { pinX: 72, pinY: 32, pillAlign: "right" },
  "rev-ea-kushtia": { pinX: 24, pinY: 48, pillAlign: "left" },
  "rev-ea-dhaka": { pinX: 46, pinY: 48, pillAlign: "top" },
  "rev-ea-cumilla": { pinX: 59, pinY: 51, pillAlign: "right" },
  "rev-ea-khulna": { pinX: 30, pinY: 65, pillAlign: "left" },
  "rev-ea-barishal": { pinX: 47, pinY: 66, pillAlign: "top" },
  "rev-ea-chattogram": { pinX: 74, pinY: 67, pillAlign: "right" },
};

function getInitials(name: string): string {
  const clean = name.replace(/\s*\(Sample\)\s*/i, "").trim();
  const parts = clean.split(/\s+/);
  return parts.length >= 2
    ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    : clean.slice(0, 2).toUpperCase();
}

export function BangladeshReviewsSection({
  reviews,
}: BangladeshReviewsSectionProps) {
  const displayReviews = reviews.slice(0, 12);
  const [activeId, setActiveId] = React.useState<string>(
    displayReviews[8]?.id ?? displayReviews[0]?.id ?? ""
  );

  if (displayReviews.length === 0) return null;

  const activeReview =
    displayReviews.find((r) => r.id === activeId) ?? displayReviews[0];

  return (
    <SectionWrapper surface="default" containerSize="wide">
      <SectionHeading
        eyebrow="Nationwide Student Reviews"
        title="Students from Across Bangladesh"
        titleBn="সারাদেশের শিক্ষার্থীদের অভিজ্ঞতা ও রিভিউ"
        description="Hover or click any floating student badge directly on the Bangladesh map to read their full review and batch."
        align="center"
      />

      <DemoDataBanner
        className="mx-auto mb-8 max-w-4xl"
        message="Sample Student Reviews: Student badges and reviews displayed on the map are illustrative placeholders pending verified testimonials."
      />

      {/* Full-Width Frameless Map Stage — No Outer Box, Border, or Background */}
      <div className="relative w-full">
        {/* Desktop & Tablet Full-Width Map with All 12 Floating Student Pills Directly On-Map */}
        <div className="relative hidden w-full pb-32 pt-4 md:block">
          <div className="relative mx-auto aspect-[685/741] w-full max-w-[740px]">
            <Image
              src="/images/bangladesh-map.png"
              alt="Detailed 64-district map of Bangladesh showing Al Qalam English Academy student locations"
              fill
              sizes="(max-width: 768px) 100vw, 740px"
              className="select-none object-contain"
            />

            {/* 12 Exact District Pins + Floating White Student Pills */}
            {displayReviews.map((review) => {
              const layout = MAP_PIN_LAYOUT[review.id];
              if (!layout) return null;
              const isActive = review.id === activeId;
              const shortName = review.studentName.replace(" (Sample)", "");

              const pillOffsetClass =
                layout.pillAlign === "left"
                  ? "right-4 top-1/2 -translate-y-1/2"
                  : layout.pillAlign === "right"
                    ? "left-4 top-1/2 -translate-y-1/2"
                    : "bottom-4 left-1/2 -translate-x-1/2";

              return (
                <div
                  key={review.id}
                  style={{
                    left: `${layout.pinX}%`,
                    top: `${layout.pinY}%`,
                  }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2",
                    isActive ? "z-30" : "z-20"
                  )}
                >
                  {/* District Dot Pin */}
                  <button
                    type="button"
                    aria-label={`Select review by ${shortName} (${review.batchName})`}
                    onMouseEnter={() => setActiveId(review.id)}
                    onFocus={() => setActiveId(review.id)}
                    onClick={() => setActiveId(review.id)}
                    className="relative flex size-4 items-center justify-center cursor-pointer focus-visible:outline-none"
                  >
                    {isActive && (
                      <span className="absolute size-7 animate-ping rounded-full bg-accent/45" />
                    )}
                    <span
                      className={cn(
                        "relative block rounded-full border-2 border-card shadow-sm transition-standard",
                        isActive
                          ? "size-4 bg-accent ring-2 ring-primary/40"
                          : "size-3 bg-primary hover:scale-125"
                      )}
                    />
                  </button>

                  {/* Floating White Pill Directly Attached to the Pin */}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(review.id)}
                    onFocus={() => setActiveId(review.id)}
                    onClick={() => setActiveId(review.id)}
                    className={cn(
                      "absolute inline-flex items-center gap-1.5 rounded-full border bg-card/95 py-1 pl-1 pr-2.5 shadow-md backdrop-blur-xs transition-standard cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      pillOffsetClass,
                      isActive
                        ? "scale-105 border-primary shadow-elevated ring-2 ring-primary/20"
                        : "border-border/80 hover:scale-105 hover:border-primary/50"
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      )}
                    >
                      {getInitials(review.studentName)}
                    </span>
                    <span className="whitespace-nowrap text-[11px] font-semibold text-foreground">
                      {shortName}
                    </span>
                    <span
                      className={cn(
                        "whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                        isActive
                          ? "bg-accent/25 text-accent-foreground"
                          : "bg-primary/10 text-primary"
                      )}
                    >
                      {review.batchName}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Active Student Review Floating Card Anchored Cleanly at Bottom */}
          <div className="absolute bottom-2 left-1/2 z-30 w-full max-w-2xl -translate-x-1/2">
            <div className="rounded-2xl border border-primary/25 bg-card/95 px-6 py-4 shadow-elevated backdrop-blur-md">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {getInitials(activeReview.studentName)}
                  </span>
                  <div className="typography-small font-bold text-foreground">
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
                      className="size-3.5 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Quote
                  className="mt-0.5 size-4 shrink-0 text-primary/40"
                  aria-hidden="true"
                />
                <p className="typography-small text-foreground/90 leading-relaxed">
                  &ldquo;{activeReview.quote}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile View: Frameless Bangladesh Map + Tap Pins + Review Card */}
        <div className="space-y-4 md:hidden">
          <div className="relative mx-auto aspect-[685/741] w-full max-w-sm">
            <Image
              src="/images/bangladesh-map.png"
              alt="Detailed 64-district map of Bangladesh"
              fill
              sizes="384px"
              className="select-none object-contain"
            />
            {displayReviews.map((review) => {
              const layout = MAP_PIN_LAYOUT[review.id];
              if (!layout) return null;
              const isActive = review.id === activeId;
              return (
                <button
                  key={review.id}
                  type="button"
                  aria-label={`Select ${review.studentName}`}
                  onClick={() => setActiveId(review.id)}
                  style={{
                    left: `${layout.pinX}%`,
                    top: `${layout.pinY}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                >
                  <span
                    className={cn(
                      "block rounded-full border-2 border-card shadow-sm",
                      isActive
                        ? "size-4 bg-accent ring-2 ring-primary/40"
                        : "size-3 bg-primary"
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-primary/25 bg-card p-4 shadow-md">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="typography-small font-bold text-foreground">
                {activeReview.studentName}
              </span>
              <Badge variant="accent">{activeReview.batchName}</Badge>
            </div>
            <p className="typography-small text-muted-foreground leading-relaxed">
              &ldquo;{activeReview.quote}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {displayReviews.map((review) => {
              const isActive = review.id === activeId;
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveId(review.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 typography-caption font-medium transition-standard cursor-pointer",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground"
                  )}
                >
                  <span>{review.studentName.replace(" (Sample)", "")}</span>
                  <span className="opacity-75">• {review.batchName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
