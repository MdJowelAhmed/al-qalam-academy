"use client";

import * as React from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Award,
  BookOpen,
  GitBranch,
  Layers,
  LayoutGrid,
  MessageCircle,
  MessageSquare,
  Mic,
  SlidersHorizontal,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";
import type {
  JourneyAccentTone,
  LearningJourneyStep,
} from "@/types/content";

interface LearningJourneySectionProps {
  steps: LearningJourneyStep[];
}

const iconMap = {
  "book-open": BookOpen,
  layers: Layers,
  sliders: SlidersHorizontal,
  "git-branch": GitBranch,
  "layout-grid": LayoutGrid,
  "message-circle": MessageCircle,
  "message-square": MessageSquare,
  mic: Mic,
  award: Award,
};

const ribbonClassMap: Record<JourneyAccentTone, string> = {
  emerald: "journey-ribbon-emerald",
  navy: "journey-ribbon-navy",
  gold: "journey-ribbon-gold",
  info: "journey-ribbon-info",
  success: "journey-ribbon-success",
};

const TICK_COUNT = 28;
const CARD_SPACING_PX = 215;

interface ScrollStepCardProps {
  step: LearningJourneyStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isActive: boolean;
  onSelect: () => void;
}

function ScrollStepCard({
  step,
  index,
  total,
  progress,
  isActive,
  onSelect,
}: ScrollStepCardProps) {
  const Icon = iconMap[step.iconName];
  const stepUnit = 1 / Math.max(1, total - 1);
  const center = index * stepUnit;

  // Continuous relative distance: -1 (above), 0 (active), +1 (below)
  const rel = useTransform(progress, (p) => (p - center) / stepUnit);

  const y = useTransform(rel, [-2, -1, 0, 1, 2], [
    CARD_SPACING_PX * 2,
    CARD_SPACING_PX,
    0,
    -CARD_SPACING_PX,
    -CARD_SPACING_PX * 2,
  ]);
  const scale = useTransform(rel, [-1.4, -1, 0, 1, 1.4], [0.88, 0.93, 1, 0.93, 0.88]);
  const rotate = useTransform(rel, [-1, 0, 1], [3, -0.8, -3.5]);
  const opacity = useTransform(rel, [-1.55, -1, 0, 1, 1.55], [0, 0.42, 1, 0.42, 0]);

  return (
    <motion.div
      style={{ y, scale, rotate, opacity }}
      onClick={onSelect}
      className={cn(
        "absolute left-0 flex min-h-[188px] w-full max-w-[500px] overflow-hidden rounded-2xl border bg-card shadow-elevated transition-colors cursor-pointer xl:max-w-[520px]",
        isActive
          ? "z-20 border-primary/35"
          : "z-10 border-border/75 hover:border-primary/40"
      )}
    >
      {/* Left Vertical Colored Step Ribbon */}
      <div
        className={cn(
          "flex w-11 shrink-0 items-center justify-center",
          ribbonClassMap[step.accentTone]
        )}
      >
        <span className="-rotate-90 whitespace-nowrap font-bengali text-xs font-bold tracking-wider">
          {step.stepNumberBn}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-center gap-2.5 p-5 xl:p-6">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-xl shadow-xs",
              ribbonClassMap[step.accentTone]
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </div>
          <h3 className="font-bengali text-lg font-bold text-foreground xl:text-xl">
            {step.titleBn}
          </h3>
        </div>
        <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
          {step.descriptionBn}
        </p>
      </div>
    </motion.div>
  );
}

export function LearningJourneySection({ steps }: LearningJourneySectionProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Physics-damped spring progress so wheel and cards glide smoothly on every scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.45,
  });

  // Smoothly rotate ONLY the outer tick-mark dial ring
  const dialRotation = useTransform(
    smoothProgress,
    [0, 1],
    [0, -((steps.length - 1) * 24)]
  );

  React.useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      const idx = Math.min(
        steps.length - 1,
        Math.max(0, Math.round(latest * (steps.length - 1)))
      );
      setActiveIndex(idx);
    });
    return () => unsubscribe();
  }, [smoothProgress, steps.length]);

  const jumpToStep = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollableHeight = el.offsetHeight - window.innerHeight;
    if (scrollableHeight <= 0) return;
    const targetScrollY =
      window.scrollY +
      rect.top +
      (index / Math.max(1, steps.length - 1)) * scrollableHeight;
    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
  };

  if (steps.length === 0) return null;

  return (
    <section
      aria-label="How Our Program Works"
      className="relative border-y border-border bg-journey-stage"
    >
      {/* Subtle Background Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-subtle-grid opacity-40"
      />

      {/* Desktop Scroll-Linked Rotary Dial + Continuous Smooth Step Cards */}
      <div
        ref={trackRef}
        className="relative hidden lg:block"
        style={{ height: `${Math.max(260, steps.length * 52)}vh` }}
      >
        <div className="sticky top-header flex h-[calc(100vh-var(--header-height))] flex-col justify-center overflow-hidden py-6">
          <Container className="relative z-10 flex h-full flex-col justify-between">
            {/* Centered Two-Line Bengali Header */}
            <div className="mx-auto max-w-2xl text-center space-y-2">
              <h2 className="font-bengali text-3xl font-bold leading-tight text-foreground xl:text-4xl">
                আমাদের ৪০ দিনের প্রোগ্রাম
                <span className="block text-hero-accent">
                  কীভাবে কাজ করবে?
                </span>
              </h2>
              <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                এটি একটি পরিকল্পিত ও গাইডেড লার্নিং জার্নি, যেখানে ধাপে ধাপে
                তোমার English Fluency বাড়ানো, নিয়মিত বলার অভ্যাস তৈরি এবং
                আত্মবিশ্বাসী প্রেজেন্টেশনের জন্য প্রস্তুত করা হবে।
              </p>

              {/* Clickable Quick-Jump Step Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {steps.map((step, idx) => (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => jumpToStep(idx)}
                    className={cn(
                      "rounded-full border px-3 py-1 font-bengali typography-caption font-semibold transition-standard cursor-pointer",
                      idx === activeIndex
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-border bg-card/85 text-muted-foreground hover:border-primary/45 hover:text-foreground"
                    )}
                  >
                    {step.stepNumberBn}
                  </button>
                ))}
              </div>
            </div>

            {/* Rotary Dial (Left) + Connector + Continuous Smooth Card Stack (Right) */}
            <div className="relative my-auto grid flex-1 grid-cols-12 items-center gap-6">
              {/* Left Rotary Circular Dial */}
              <div className="relative col-span-5 flex items-center justify-end pr-6">
                <div className="relative -ml-40 size-[400px] shrink-0 xl:size-[440px]">
                  {/* Rotating Outer Ring with Radial Tick Marks ONLY */}
                  <motion.div
                    style={{ rotate: dialRotation }}
                    className="journey-dial-ring relative size-full rounded-full border border-border/80 will-change-transform"
                  >
                    {Array.from({ length: TICK_COUNT }).map((_, i) => {
                      const deg = (i * 360) / TICK_COUNT;
                      const isMajor = i % 2 === 0;
                      return (
                        <span
                          key={i}
                          aria-hidden="true"
                          style={{ transform: `rotate(${deg}deg)` }}
                          className="pointer-events-none absolute inset-0 flex justify-center"
                        >
                          <span
                            className={cn(
                              "mt-2 block w-px rounded-full",
                              isMajor ? "h-5 bg-primary/45" : "h-3 bg-border"
                            )}
                          />
                        </span>
                      );
                    })}
                  </motion.div>

                  {/* Fixed Upright Center Disc (Does NOT Rotate With the Wheel) */}
                  <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex size-[60%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-border/60 bg-card/95 px-6 text-center shadow-inner">
                    <span className="font-bengali typography-caption font-semibold uppercase tracking-wider text-primary">
                      ধাপ {activeIndex + 1} / {steps.length}
                    </span>
                    <span className="mt-1 font-bengali text-xl font-bold text-foreground">
                      {steps[activeIndex]?.stepNumberBn}
                    </span>
                  </div>

                  {/* Glossy 3D Orb + Crisp Horizontal Connector Line at 3-o'clock */}
                  <div className="pointer-events-none absolute right-[-18px] top-1/2 z-20 flex -translate-y-1/2 items-center">
                    <span className="journey-orb block size-11 rounded-full border border-card/80" />
                    <span className="block h-0.5 w-20 bg-primary/60 xl:w-24" />
                    <span className="block size-3.5 rounded-full border-2 border-primary bg-card shadow-xs" />
                  </div>
                </div>
              </div>

              {/* Right Narrower Continuous Scroll-Driven Step Cards */}
              <div className="relative col-span-7 flex h-[400px] items-center pl-4">
                {steps.map((step, index) => (
                  <ScrollStepCard
                    key={step.id}
                    step={step}
                    index={index}
                    total={steps.length}
                    progress={smoothProgress}
                    isActive={index === activeIndex}
                    onSelect={() => jumpToStep(index)}
                  />
                ))}
              </div>
            </div>
          </Container>
        </div>
      </div>

      {/* Mobile & Tablet Clean Vertical Step Cards */}
      <div className="relative z-10 section-spacing-md lg:hidden">
        <Container className="space-y-8">
          <div className="mx-auto max-w-xl text-center space-y-2.5">
            <h2 className="font-bengali text-2xl font-bold leading-tight text-foreground sm:text-3xl">
              আমাদের ৪০ দিনের প্রোগ্রাম
              <span className="block text-hero-accent">
                কীভাবে কাজ করবে?
              </span>
            </h2>
            <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
              ধাপে ধাপে English Fluency, Grammar ও Stage Presentation-এ
              দক্ষ হয়ে ওঠার গাইডেড লার্নিং জার্নি।
            </p>
          </div>

          <div className="space-y-4">
            {steps.map((step) => {
              const Icon = iconMap[step.iconName];
              return (
                <div
                  key={step.id}
                  className="flex overflow-hidden rounded-2xl border border-border bg-card shadow-card"
                >
                  <div
                    className={cn(
                      "flex w-10 shrink-0 items-center justify-center",
                      ribbonClassMap[step.accentTone]
                    )}
                  >
                    <span className="-rotate-90 whitespace-nowrap font-bengali text-[11px] font-bold">
                      {step.stepNumberBn}
                    </span>
                  </div>
                  <div className="flex-1 space-y-2.5 p-5">
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-lg shadow-xs",
                          ribbonClassMap[step.accentTone]
                        )}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-bengali text-lg font-bold text-foreground">
                        {step.titleBn}
                      </h3>
                    </div>
                    <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                      {step.descriptionBn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}
