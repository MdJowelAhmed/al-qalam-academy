import {
  Award,
  BookOpen,
  Compass,
  HeartHandshake,
  Languages,
  Users,
} from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { layoutConfig } from "@/config/layout.config";
import type { CoreValue } from "@/types/content";

const iconMap = {
  "book-open": BookOpen,
  compass: Compass,
  "heart-handshake": HeartHandshake,
  award: Award,
  languages: Languages,
  users: Users,
};

const bengaliIndices = ["০১", "০২", "০৩", "০৪", "০৫", "০৬"];

interface ValuesSectionProps {
  values: CoreValue[];
}

export function ValuesSection({ values }: ValuesSectionProps) {
  return (
    <SectionWrapper surface="subtle" withPattern>
      <SectionHeading
        eyebrow="আমাদের শিক্ষাদর্শন"
        title="আমাদের মূল মূল্যবোধ ও বৈশিষ্ট্য"
        description="আধুনিক ইংরেজি শিক্ষা হোক কিংবা বিশুদ্ধ কুরআন ও দ্বীনি ইলম—আল-কলমের প্রতিটি শ্রেণিকক্ষে আদব, শৃঙ্খলা এবং ব্যক্তিগত যত্ন সমানভাবে অনুসরণ করা হয়।"
        align="center"
      />

      <div className={layoutConfig.grid.threeCol}>
        {values.map((value, index) => {
          const Icon = iconMap[value.iconName];
          return (
            <MotionReveal key={value.id} delay={index * 0.05}>
              <Card className="group h-full border-border/85 transition-standard hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-standard group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <span className="font-bengali typography-caption font-bold text-muted-foreground/70">
                      {bengaliIndices[index] ?? `0${index + 1}`}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="font-bengali text-xl">
                      {value.titleBn}
                    </CardTitle>
                    <p className="typography-caption font-medium text-primary/85">
                      {value.title}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            </MotionReveal>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
