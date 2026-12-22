"use client";

import * as React from "react";
import { GraduationCap, Star } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { BangladeshDivision, StudentReview } from "@/types/content";

interface BangladeshReviewsSectionProps {
  reviews: StudentReview[];
}

/**
 * Multi-division Bangladesh vector silhouette (no place names on map).
 * Drawn in `0 0 420 550` coordinates and centered inside the `1200 x 780` full-width stage.
 */
const MAP_OFFSET_X = 390;
const MAP_OFFSET_Y = 115;

const LEFT_CARD_EDGE_X = 336;
const RIGHT_CARD_EDGE_X = 864;
const ROW_ANCHOR_YS = [65, 195, 325, 455, 585, 715];

const DIVISION_SHAPES: {
  division: BangladeshDivision;
  d: string;
  shadeMix: string;
}[] = [
  {
    division: "Rangpur",
    d: "M 42 22 L 50 34 L 68 42 L 88 38 L 98 48 L 112 62 L 132 70 L 146 60 L 154 76 L 150 96 L 156 112 L 148 128 L 138 148 L 134 162 L 116 156 L 94 148 L 78 134 L 66 122 L 42 118 L 28 102 L 14 86 L 16 68 L 32 54 L 38 36 Z",
    shadeMix: "color-mix(in oklch, var(--secondary) 24%, var(--card))",
  },
  {
    division: "Rajshahi",
    d: "M 44 148 L 66 144 L 84 144 L 106 154 L 132 166 L 140 184 L 148 206 L 146 232 L 138 256 L 122 266 L 102 256 L 84 240 L 66 238 L 54 222 L 32 214 L 10 198 L 6 184 L 22 172 L 34 160 Z",
    shadeMix: "color-mix(in oklch, var(--primary) 26%, var(--card))",
  },
  {
    division: "Mymensingh",
    d: "M 156 132 L 176 146 L 204 152 L 234 156 L 258 164 L 266 184 L 254 206 L 234 218 L 198 220 L 164 214 L 154 192 L 146 164 Z",
    shadeMix: "color-mix(in oklch, var(--primary) 20%, var(--card))",
  },
  {
    division: "Dhaka",
    d: "M 162 218 L 198 222 L 236 220 L 266 206 L 274 228 L 258 252 L 244 274 L 228 294 L 220 318 L 198 332 L 174 338 L 154 328 L 138 308 L 122 292 L 114 274 L 136 266 L 152 248 Z",
    shadeMix: "color-mix(in oklch, var(--accent) 26%, var(--card))",
  },
  {
    division: "Sylhet",
    d: "M 262 152 L 290 148 L 326 152 L 360 156 L 382 162 L 392 176 L 376 184 L 368 200 L 356 218 L 340 232 L 318 228 L 302 240 L 290 238 L 284 220 L 270 204 L 260 180 Z",
    shadeMix: "color-mix(in oklch, var(--primary) 32%, var(--card))",
  },
  {
    division: "Khulna",
    d: "M 58 238 L 80 248 L 106 268 L 122 288 L 142 316 L 158 342 L 162 372 L 156 402 L 162 426 L 148 438 L 138 424 L 128 442 L 116 436 L 108 450 L 94 446 L 86 426 L 82 406 L 78 378 L 76 346 L 70 314 L 58 296 L 62 276 L 52 260 Z",
    shadeMix: "color-mix(in oklch, var(--secondary) 18%, var(--card))",
  },
  {
    division: "Barishal",
    d: "M 174 342 L 198 336 L 224 330 L 240 344 L 246 372 L 254 398 L 246 422 L 234 434 L 224 416 L 212 436 L 198 438 L 188 424 L 176 436 L 164 426 L 166 396 L 168 368 Z",
    shadeMix: "color-mix(in oklch, var(--secondary) 30%, var(--card))",
  },
  {
    division: "Chattogram",
    d: "M 276 226 L 292 238 L 290 264 L 282 286 L 288 308 L 304 328 L 316 344 L 332 332 L 348 304 L 366 286 L 382 296 L 386 330 L 390 368 L 398 408 L 408 452 L 412 482 L 398 486 L 384 476 L 378 504 L 384 528 L 374 532 L 360 506 L 352 478 L 342 454 L 336 424 L 328 394 L 312 368 L 296 364 L 278 380 L 264 388 L 254 372 L 248 344 L 234 326 L 232 296 L 252 270 Z",
    shadeMix: "color-mix(in oklch, var(--primary) 28%, var(--card))",
  },
];

function ReviewNodeCard({
  review,
  isActive,
  onSelect,
}: {
  review: StudentReview;
  isActive: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={onSelect}
      onFocus={onSelect}
      onClick={onSelect}
      className={cn(
        "group flex h-full w-full flex-col justify-between rounded-xl border p-3.5 text-left transition-standard cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive
          ? "border-primary bg-card shadow-md ring-1 ring-primary/25"
          : "border-border/80 bg-card/90 shadow-xs hover:border-primary/45 hover:bg-card"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate typography-small font-semibold text-foreground group-hover:text-primary transition-standard">
            {review.studentName.replace(" (Sample)", "")}
          </div>
          <div className="mt-0.5 flex items-center gap-0.5 text-accent">
            {Array.from({ length: review.rating }).map((_, idx) => (
              <Star
                key={idx}
                className="size-3 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
        <Badge
          variant={isActive ? "accent" : "primary"}
          className="shrink-0 px-2 py-0.5"
        >
          <GraduationCap className="size-3" />
          {review.batchName}
        </Badge>
      </div>

      <p className="mt-2 typography-caption text-muted-foreground line-clamp-2 leading-relaxed">
        &ldquo;{review.quote}&rdquo;
      </p>
    </button>
  );
}

export function BangladeshReviewsSection({
  reviews,
}: BangladeshReviewsSectionProps) {
  const displayReviews = reviews.slice(0, 12);
  const [activeId, setActiveId] = React.useState<string>(
    displayReviews[0]?.id ?? ""
  );

  if (displayReviews.length === 0) return null;

  const leftReviews = displayReviews.slice(0, 6);
  const rightReviews = displayReviews.slice(6, 12);
  const activeReview =
    displayReviews.find((r) => r.id === activeId) ?? displayReviews[0];

  return (
    <SectionWrapper surface="subtle" containerSize="wide" withPattern>
      <SectionHeading
        eyebrow="Students Across Bangladesh"
        title="12 Student Voices Mapped Across Bangladesh"
        titleBn="সারাদেশের শিক্ষার্থীদের অভিজ্ঞতা ও রিভিউ"
        description="Every review connects directly to the student's home region on the Bangladesh map—hover or tap any review or map pin to highlight their journey."
        align="center"
      />

      <DemoDataBanner
        className="mx-auto mb-8 max-w-4xl"
        message="Sample Student Reviews: These 12 mapped reviews are illustrative placeholder entries showing how verified student reviews from across Bangladesh will appear."
      />

      {/* Full-Width Desktop Map-Connected Stage (12 Reviews Visible Simultaneously) */}
      <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-elevated sm:p-6 lg:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-hero-gradient opacity-55"
        />

        {/* Desktop 3-Zone Connected Stage: 6 Left Cards + Center Map + 6 Right Cards */}
        <div className="relative z-10 hidden lg:block">
          <div className="relative mx-auto h-[780px] w-full">
            {/* Unified Full-Width SVG: Center Bangladesh Map + 12 Direct Connector Lines + 12 Pins */}
            <svg
              viewBox="0 0 1200 780"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 size-full"
              aria-hidden="true"
            >
              {/* Connector Lines from Left 6 Cards to Exact Map Pins */}
              {leftReviews.map((review, rowIdx) => {
                const isActive = review.id === activeId;
                const startX = LEFT_CARD_EDGE_X;
                const startY = ROW_ANCHOR_YS[rowIdx];
                const endX = MAP_OFFSET_X + review.mapX;
                const endY = MAP_OFFSET_Y + review.mapY;
                const midX = startX + (endX - startX) * 0.45;
                return (
                  <path
                    key={`line-l-${review.id}`}
                    d={`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`}
                    fill="none"
                    stroke={isActive ? "var(--accent)" : "var(--primary)"}
                    strokeWidth={isActive ? 2.5 : 1.25}
                    strokeDasharray={isActive ? "0" : "4 4"}
                    opacity={isActive ? 1 : 0.42}
                  />
                );
              })}

              {/* Connector Lines from Right 6 Cards to Exact Map Pins */}
              {rightReviews.map((review, rowIdx) => {
                const isActive = review.id === activeId;
                const startX = RIGHT_CARD_EDGE_X;
                const startY = ROW_ANCHOR_YS[rowIdx];
                const endX = MAP_OFFSET_X + review.mapX;
                const endY = MAP_OFFSET_Y + review.mapY;
                const midX = startX - (startX - endX) * 0.45;
                return (
                  <path
                    key={`line-r-${review.id}`}
                    d={`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`}
                    fill="none"
                    stroke={isActive ? "var(--accent)" : "var(--primary)"}
                    strokeWidth={isActive ? 2.5 : 1.25}
                    strokeDasharray={isActive ? "0" : "4 4"}
                    opacity={isActive ? 1 : 0.42}
                  />
                );
              })}
            </svg>

            {/* Centered Aspect-Locked Interactive Bangladesh Map SVG */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <svg
                viewBox="0 0 420 550"
                className="pointer-events-auto h-[550px] w-[420px] drop-shadow-md"
                role="img"
                aria-label="Interactive Bangladesh map with 12 connected student review locations"
              >
                <defs>
                  <filter
                    id="bd-map-elev"
                    x="-10%"
                    y="-10%"
                    width="120%"
                    height="120%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="4"
                      stdDeviation="4"
                      floodColor="var(--secondary)"
                      floodOpacity="0.14"
                    />
                  </filter>
                </defs>

                <g filter="url(#bd-map-elev)">
                  {DIVISION_SHAPES.map((shape) => {
                    const isSelected = activeReview.division === shape.division;
                    const firstInDiv = displayReviews.find(
                      (r) => r.division === shape.division
                    );
                    return (
                      <path
                        key={shape.division}
                        d={shape.d}
                        fill={isSelected ? "var(--primary)" : shape.shadeMix}
                        stroke="var(--card)"
                        strokeWidth={isSelected ? 2.6 : 2}
                        strokeLinejoin="round"
                        onClick={() => {
                          if (firstInDiv) setActiveId(firstInDiv.id);
                        }}
                        className="cursor-pointer transition-all duration-300"
                      />
                    );
                  })}
                </g>

                {/* 12 Interactive Location Pins (No Place Names) */}
                {displayReviews.map((review) => {
                  const isActive = review.id === activeId;
                  return (
                    <g
                      key={review.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${review.studentName} (${review.batchName})`}
                      onMouseEnter={() => setActiveId(review.id)}
                      onClick={() => setActiveId(review.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(review.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                    >
                      <title>{`${review.studentName} — ${review.batchName}`}</title>
                      {isActive && (
                        <circle
                          cx={review.mapX}
                          cy={review.mapY}
                          r="17"
                          fill="color-mix(in oklch, var(--accent) 34%, transparent)"
                          className="animate-ping"
                        />
                      )}
                      <circle
                        cx={review.mapX}
                        cy={review.mapY}
                        r={isActive ? 8 : 5.5}
                        fill={isActive ? "var(--accent)" : "var(--secondary)"}
                        stroke="var(--card)"
                        strokeWidth="2.2"
                      />
                      <circle
                        cx={review.mapX}
                        cy={review.mapY}
                        r={isActive ? 2.6 : 1.8}
                        fill={
                          isActive
                            ? "var(--secondary)"
                            : "var(--primary-foreground)"
                        }
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Left Column: 6 Student Review Cards */}
            <div className="absolute inset-y-0 left-0 z-20 grid w-[28%] grid-rows-6 gap-3">
              {leftReviews.map((review) => (
                <ReviewNodeCard
                  key={review.id}
                  review={review}
                  isActive={review.id === activeId}
                  onSelect={() => setActiveId(review.id)}
                />
              ))}
            </div>

            {/* Right Column: 6 Student Review Cards */}
            <div className="absolute inset-y-0 right-0 z-20 grid w-[28%] grid-rows-6 gap-3">
              {rightReviews.map((review) => (
                <ReviewNodeCard
                  key={review.id}
                  review={review}
                  isActive={review.id === activeId}
                  onSelect={() => setActiveId(review.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Responsive View: Map + All 12 Connected Cards */}
        <div className="relative z-10 space-y-6 lg:hidden">
          <div className="mx-auto max-w-xs">
            <svg
              viewBox="0 0 420 550"
              className="h-auto w-full drop-shadow-sm"
              role="img"
              aria-label="Bangladesh map showing 12 student locations"
            >
              {DIVISION_SHAPES.map((shape) => {
                const isSelected = activeReview.division === shape.division;
                return (
                  <path
                    key={shape.division}
                    d={shape.d}
                    fill={isSelected ? "var(--primary)" : shape.shadeMix}
                    stroke="var(--card)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                );
              })}
              {displayReviews.map((review) => {
                const isActive = review.id === activeId;
                return (
                  <g
                    key={review.id}
                    onClick={() => setActiveId(review.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={review.mapX}
                      cy={review.mapY}
                      r={isActive ? 8.5 : 5.5}
                      fill={isActive ? "var(--accent)" : "var(--secondary)"}
                      stroke="var(--card)"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {displayReviews.map((review) => (
              <ReviewNodeCard
                key={review.id}
                review={review}
                isActive={review.id === activeId}
                onSelect={() => setActiveId(review.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
