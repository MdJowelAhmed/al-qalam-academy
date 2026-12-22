"use client";

import { motion } from "framer-motion";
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
import {
  animationEasings,
  staggerContainerVariants,
  staggerItemVariants,
  viewportConfig,
} from "@/config/animation.config";
import { layoutConfig } from "@/config/layout.config";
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

export function CampusFacilitiesSection({
  facilities,
}: CampusFacilitiesSectionProps) {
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

      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className={layoutConfig.grid.threeCol}
      >
        {facilities.map((facility) => {
          const Icon = iconMap[facility.iconName];
          return (
            <motion.div
              key={facility.id}
              variants={staggerItemVariants}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: animationEasings.standard }}
            >
              <Card className="h-full border-border/80 bg-card hover:border-primary/40 hover:shadow-md">
                <CardContent className="space-y-3.5 p-6">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-bengali text-lg font-bold text-foreground">
                    {facility.titleBn}
                  </h3>
                  <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                    {facility.descriptionBn}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
