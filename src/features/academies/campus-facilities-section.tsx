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
  ClipboardCheck,
  Clock,
  Home,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { CampusFacility } from "@/types/content";

interface CampusFacilitiesSectionProps {
  facilities: CampusFacility[];
}

const iconMap = {
  "shield-check": ShieldCheck,
  home: Home,
  users: Users,
  "user-check": UserCheck,
  "clipboard-check": ClipboardCheck,
  clock: Clock,
};

const BENGALI_NUMERALS = ["০১", "০২", "০৩", "০৪", "০৫", "০৬", "০৭", "০৮"];

interface RoadmapRowProps {
  facility: CampusFacility;
  index: number;
  total: number;
  lineProgress: MotionValue<number>;
}

function RoadmapRow({
  facility,
  index,
  total,
  lineProgress,
}: RoadmapRowProps) {
  const Icon = iconMap[facility.iconName];
  const isLeft = index % 2 === 0;
  const stepNum = BENGALI_NUMERALS[index] ?? `${index + 1}`;

  // Sweet-spot vertical milestone thresholds along the 0..1 spine
  const milestonePoint = (index + 0.35) / total;
  const nodeStart = Math.max(0, milestonePoint - 0.06);
  const nodeEnd = Math.min(1, milestonePoint);
  const cardStart = Math.max(0, milestonePoint - 0.03);
  const cardEnd = Math.min(1, milestonePoint + 0.05);

  // Node illuminates right as the thick center spine arrives
  const nodeScale = useTransform(lineProgress, [nodeStart, nodeEnd], [0.78, 1]);
  const nodeOpacity = useTransform(lineProgress, [nodeStart, nodeEnd], [0.35, 1]);

  // Horizontal beam extends right after the node lights up
  const beamScaleX = useTransform(lineProgress, [nodeEnd, cardEnd], [0, 1]);

  // Card smoothly reveals ONLY once the center spine reaches this card's spot
  const cardOpacity = useTransform(lineProgress, [cardStart, cardEnd], [0, 1]);
  const cardX = useTransform(
    lineProgress,
    [cardStart, cardEnd],
    [isLeft ? -44 : 44, 0]
  );
  const cardScale = useTransform(lineProgress, [cardStart, cardEnd], [0.94, 1]);

  return (
    <div className="relative grid grid-cols-1 items-center md:grid-cols-2">
      {/* Center Milestone Node */}
      <motion.div
        style={{ scale: nodeScale, opacity: nodeOpacity }}
        className="absolute left-5 top-6 z-20 flex size-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-card bg-primary font-bengali text-xs font-bold text-primary-foreground shadow-md ring-4 ring-primary/20 md:left-1/2 md:top-1/2 md:-translate-y-1/2"
      >
        {stepNum}
      </motion.div>

      {/* Thick Horizontal Connector Beam from Center Node to Card (Desktop md+) */}
      <motion.span
        aria-hidden="true"
        style={{
          scaleX: beamScaleX,
          transformOrigin: isLeft ? "right center" : "left center",
        }}
        className={cn(
          "pointer-events-none absolute top-1/2 z-10 hidden h-1 w-10 -translate-y-1/2 rounded-full md:block",
          isLeft
            ? "right-1/2 mr-5 bg-gradient-to-l from-primary to-accent"
            : "left-1/2 ml-5 bg-gradient-to-r from-primary to-accent"
        )}
      />

      {/* Card Container (Reveals Only When Spine Reaches Its Position) */}
      <motion.div
        style={{
          opacity: cardOpacity,
          x: cardX,
          scale: cardScale,
        }}
        className={cn(
          "pl-14 md:pl-0",
          isLeft ? "md:col-start-1 md:pr-14" : "md:col-start-2 md:pl-14"
        )}
      >
        <Card className="group relative overflow-hidden border-border/80 bg-card shadow-card transition-standard hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
          <div
            aria-hidden="true"
            className={cn(
              "h-1.5 w-full",
              isLeft
                ? "bg-gradient-to-r from-primary to-accent"
                : "bg-gradient-to-r from-secondary to-primary"
            )}
          />
          <CardContent className="flex items-start gap-4 p-5 sm:p-6">
            <div
              className={cn(
                "flex size-12 shrink-0 items-center justify-center rounded-xl transition-standard",
                isLeft
                  ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                  : "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground"
              )}
            >
              <Icon className="size-6" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <div className="font-bengali typography-caption font-semibold uppercase tracking-wider text-primary">
                সুবিধা {stepNum}
              </div>
              <h3 className="font-bengali text-lg font-bold text-foreground sm:text-xl">
                {facility.titleBn}
              </h3>
              <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                {facility.descriptionBn}
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

export function CampusFacilitiesSection({
  facilities,
}: CampusFacilitiesSectionProps) {
  const timelineRef = React.useRef<HTMLDivElement>(null);

  // Tip of the thick glowing center spine leads comfortably at ~74% down the viewport
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 76%", "end 72%"],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  if (facilities.length === 0) return null;

  return (
    <SectionWrapper surface="subtle" withPattern>
      <SectionHeading
        eyebrow="Campus & Residential Care"
        title="আবাসিক ও ক্যাম্পাস পরিবেশ"
        titleBn="নিরাপদ, শালীন ও শিক্ষাবান্ধব পরিবেশ"
        description="ঢাকা ছাড়াও দেশের বিভিন্ন প্রান্ত থেকে আসা শিক্ষার্থীদের জন্য সুশৃঙ্খল ইসলামী পরিবেশ, ছোট ব্যাচ এবং শিক্ষকদের নিবিড় তত্ত্বাবধান।"
        align="center"
      />

      {/* Modern Alternating Vertical Roadmap Timeline */}
      <div ref={timelineRef} className="relative mx-auto max-w-5xl py-6">
        {/* Bold Base Spine (Left on mobile, Dead-Center on md+) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-5 top-6 w-1.5 -translate-x-1/2 rounded-full bg-border md:left-1/2"
        />

        {/* Scroll-Driven Thick Glowing Emerald-to-Gold Progress Spine */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineProgress, transformOrigin: "top center" }}
          className="pointer-events-none absolute bottom-6 left-5 top-6 w-1.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-primary via-accent to-secondary shadow-sm md:left-1/2"
        />

        {/* 6 Alternating Roadmap Milestones */}
        <div className="space-y-12 md:space-y-16">
          {facilities.map((facility, index) => (
            <RoadmapRow
              key={facility.id}
              facility={facility}
              index={index}
              total={facilities.length}
              lineProgress={lineProgress}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
