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
 * Exact district pin positions (% on the 685x741 transparent `bangladesh-map.png`).
 * Each compact review card sits directly over its own location on the map.
 */
const MAP_PIN_COORDS: Record<string, { pinX: number; pinY: number }> = {
  "rev-ea-dinajpur": { pinX: 16, pinY: 13 },
  "rev-ea-rangpur": { pinX: 35, pinY: 18 },
  "rev-ea-rajshahi": { pinX: 16, pinY: 36 },
  "rev-ea-bogura": { pinX: 35, pinY: 33 },
  "rev-ea-mymensingh": { pinX: 55, pinY: 31 },
  "rev-ea-sylhet": { pinX: 74, pinY: 34 },
  "rev-ea-kushtia": { pinX: 22, pinY: 50 },
  "rev-ea-dhaka": { pinX: 43, pinY: 48 },
  "rev-ea-cumilla": { pinX: 62, pinY: 51 },
  "rev-ea-khulna": { pinX: 27, pinY: 67 },
  "rev-ea-barishal": { pinX: 48, pinY: 68 },
  "rev-ea-chattogram": { pinX: 74, pinY: 70 },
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
        description="Each student's name, batch, and 2-line review sits directly at their location on the Bangladesh map. Click any card to read the full review below."
        align="center"
      />

      <DemoDataBanner
        className="mx-auto mb-8 max-w-4xl"
        message="Sample Student Reviews: Student reviews displayed on the map are illustrative placeholders pending verified testimonials."
      />

      {/* Full-Width Frameless Map Stage */}
      <div className="relative w-full">
        {/* Desktop Large Map with 12 On-Location Review Cards Directly Inside the Map */}
        <div className="hidden w-full lg:block">
          <div className="relative mx-auto aspect-[685/741] w-full max-w-[940px]">
            <Image
              src="/images/bangladesh-map.png"
              alt="Detailed 64-district map of Bangladesh showing Al Qalam English Academy student locations"
              fill
              sizes="(max-width: 1024px) 100vw, 940px"
              className="select-none object-contain"
            />

            {/* 12 District Pins + Directly Centered On-Location Review Cards */}
            {displayReviews.map((review) => {
              const coords = MAP_PIN_COORDS[review.id];
              if (!coords) return null;
              const isActive = review.id === activeId;
              const shortName = review.studentName.replace(" (Sample)", "");

              return (
                <div
                  key={review.id}
                  style={{
                    left: `${coords.pinX}%`,
                    top: `${coords.pinY}%`,
                  }}
                  className={cn(
                    "absolute -translate-x-1/2 -translate-y-1/2",
                    isActive ? "z-30" : "z-20 hover:z-30"
                  )}
                >
                  {/* Floating Review Card Directly Above Its Exact Location Pin */}
                  <button
                    type="button"
                    onClick={() => setActiveId(review.id)}
                    className={cn(
                      "absolute bottom-3.5 left-1/2 w-44 -translate-x-1/2 rounded-xl border bg-card/95 p-2.5 text-left shadow-md backdrop-blur-xs transition-standard cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "scale-105 border-primary shadow-elevated ring-2 ring-primary/25"
                        : "border-border/80 hover:scale-105 hover:border-primary/50 hover:shadow-lg"
                    )}
                  >
                    <div className="mb-1 flex items-center justify-between gap-1">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span
                          className={cn(
                            "flex size-4 shrink-0 items-center justify-center rounded-full text-[8px] font-bold",
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground"
                          )}
                        >
                          {getInitials(review.studentName)}
                        </span>
                        <span className="truncate text-[10.5px] font-semibold text-foreground">
                          {shortName}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold",
                          isActive
                            ? "bg-accent/25 text-accent-foreground"
                            : "bg-primary/10 text-primary"
                        )}
                      >
                        {review.batchName}
                      </span>
                    </div>
                    <p className="line-clamp-2 text-[10px] leading-snug text-muted-foreground">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </button>

                  {/* Exact District Dot Pin */}
                  <button
                    type="button"
                    aria-label={`Read full review by ${shortName} (${review.batchName})`}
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
                </div>
              );
            })}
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
                <p className="typography-body text-foreground/90 leading-relaxed">
                  &ldquo;{activeReview.quote}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tablet & Mobile View: Transparent Bangladesh Map + Expanded Card + 2-Line Review Grid */}
        <div className="space-y-5 lg:hidden">
          <div className="relative mx-auto aspect-[685/741] w-full max-w-sm">
            <Image
              src="/images/bangladesh-map.png"
              alt="Detailed 64-district map of Bangladesh"
              fill
              sizes="384px"
              className="select-none object-contain"
            />
            {displayReviews.map((review) => {
              const coords = MAP_PIN_COORDS[review.id];
              if (!coords) return null;
              const isActive = review.id === activeId;
              return (
                <button
                  key={review.id}
                  type="button"
                  aria-label={`Select ${review.studentName}`}
                  onClick={() => setActiveId(review.id)}
                  style={{
                    left: `${coords.pinX}%`,
                    top: `${coords.pinY}%`,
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

          <div className="rounded-xl border border-primary/25 bg-card p-5 shadow-md">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="typography-small font-bold text-foreground">
                {activeReview.studentName}
              </span>
              <Badge variant="accent">{activeReview.batchName}</Badge>
            </div>
            <p className="typography-small text-foreground/90 leading-relaxed">
              &ldquo;{activeReview.quote}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {displayReviews.map((review) => {
              const isActive = review.id === activeId;
              const shortName = review.studentName.replace(" (Sample)", "");
              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveId(review.id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-standard cursor-pointer",
                    isActive
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border bg-card hover:border-primary/40"
                  )}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="typography-caption font-semibold text-foreground">
                      {shortName}
                    </span>
                    <Badge
                      variant={isActive ? "accent" : "muted"}
                      className="px-2 py-0.5"
                    >
                      {review.batchName}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 typography-caption text-muted-foreground">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
