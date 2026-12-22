"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircleQuestion,
  PenTool,
  Sprout,
  Users,
} from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  animationEasings,
  staggerContainerVariants,
  staggerItemVariants,
  viewportConfig,
} from "@/config/animation.config";
import type { CourseAudienceItem } from "@/types/content";

interface CourseAudienceSectionProps {
  items: CourseAudienceItem[];
}

const iconMap = {
  sprout: Sprout,
  "message-circle-question": MessageCircleQuestion,
  "pen-tool": PenTool,
  users: Users,
};

const transformationMilestones = [
  {
    step: "০১",
    stage: "একদম জিরো লেভেল",
    caption: "কিছুই পারা লাগবে না—শুরু হবে প্রথম ধাপ থেকে",
  },
  {
    step: "০২",
    stage: "গাইডেড প্র্যাকটিস",
    caption: "ধাপে ধাপে Sentence Making ও Spoken অনুশীলন",
  },
  {
    step: "০৩",
    stage: "কনফিডেন্ট স্পিকার",
    caption: "আত্মবিশ্বাসের সাথে সহজে ইংরেজিতে কথা বলা",
  },
];

export function CourseAudienceSection({ items }: CourseAudienceSectionProps) {
  if (items.length === 0) return null;

  return (
    <SectionWrapper surface="default">
      <div className="space-y-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.45, ease: animationEasings.standard }}
          className="mx-auto max-w-3xl space-y-3 text-center"
        >
          <Badge variant="primary" className="font-bengali">
            একদম জিরো থেকে কনফিডেন্ট ইংলিশ
          </Badge>
          <h2 className="font-bengali text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            কাদের জন্য আমাদের{" "}
            <span className="text-hero-accent">এই কোর্স?</span>
          </h2>
          <p className="font-bengali typography-lead text-muted-foreground">
            যারা ইংরেজি শিখতে চান কিন্তু এখনো কিছুই পারেন না—আমাদের কোর্সটি ঠিক
            তাদের জন্যই। আমরা একদম জিরো থেকে শুরু করে এমনভাবে শেষ করি, যাতে আপনি
            আত্মবিশ্বাসের সাথে নিজেই বাক্য তৈরি করতে এবং সহজে ইংরেজিতে কথা বলতে
            পারেন।
          </p>
        </motion.div>

        {/* Animated "Zero -> Confident Fluency" Transformation Track */}
        <div className="relative mx-auto max-w-4xl rounded-2xl border border-primary/20 bg-surface-subtle p-6 shadow-xs sm:p-7">
          <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-4">
            {/* Animated Desktop Connector Progress Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16%] right-[16%] top-5 hidden h-1 overflow-hidden rounded-full bg-border md:block"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={viewportConfig}
                transition={{
                  duration: 1.1,
                  delay: 0.2,
                  ease: animationEasings.standard,
                }}
                style={{ transformOrigin: "left center" }}
                className="size-full bg-gradient-to-r from-primary via-accent to-primary"
              />
            </div>

            {transformationMilestones.map((milestone, idx) => (
              <motion.div
                key={milestone.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportConfig}
                transition={{
                  duration: 0.45,
                  delay: 0.15 + idx * 0.2,
                  ease: animationEasings.standard,
                }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="flex size-10 items-center justify-center rounded-full border-2 border-card bg-primary font-bengali text-sm font-bold text-primary-foreground shadow-sm">
                  {milestone.step}
                </div>
                <div className="mt-3 font-bengali text-base font-bold text-foreground">
                  {milestone.stage}
                </div>
                <p className="mt-1 max-w-xs font-bengali typography-caption text-muted-foreground">
                  {milestone.caption}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4 Staggered Persona Cards */}
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-1 gap-grid md:grid-cols-2"
        >
          {items.map((item) => {
            const Icon = iconMap[item.iconName];
            return (
              <motion.div
                key={item.id}
                variants={staggerItemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: animationEasings.standard }}
              >
                <Card className="h-full border-border/80 hover:border-primary/40 hover:shadow-md">
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <Badge variant="accent" className="font-bengali">
                        {item.badgeBn}
                      </Badge>
                      <h3 className="font-bengali text-lg font-bold text-foreground sm:text-xl">
                        {item.titleBn}
                      </h3>
                      <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                        {item.descriptionBn}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Confidence Promise Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.5, ease: animationEasings.standard }}
          className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex items-start gap-3.5">
            <CheckCircle2
              className="mt-0.5 size-6 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <div className="font-bengali text-base font-bold text-foreground sm:text-lg">
                কোর্স শেষে আপনার অর্জন
              </div>
              <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                ভয় ও জড়তা কাটিয়ে আত্মবিশ্বাসের সাথে নিজেই সঠিক বাক্য তৈরি করা এবং
                সহজে ইংরেজিতে কথা বলার বাস্তব সক্ষমতা।
              </p>
            </div>
          </div>

          <Button asChild size="lg" className="shrink-0 font-bengali">
            <Link href="/contact?academy=english-academy">
              ভর্তি সম্পর্কে জানুন
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
