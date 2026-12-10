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

interface ValuesSectionProps {
  values: CoreValue[];
}

export function ValuesSection({ values }: ValuesSectionProps) {
  return (
    <SectionWrapper surface="subtle" withPattern>
      <SectionHeading
        eyebrow="Our Educational Ethos"
        title="Foundations Shared Across Both Academies"
        titleBn="আমাদের শিক্ষাদর্শন ও মূল মূল্যবোধ"
        description="Whether pursuing contemporary English-medium studies or classical Quranic scholarship, every student at Al Qalam is guided by consistent principles of Adab, clarity, and academic care."
        align="center"
      />

      <div className={layoutConfig.grid.threeCol}>
        {values.map((value, index) => {
          const Icon = iconMap[value.iconName];
          return (
            <MotionReveal key={value.id} delay={index * 0.05}>
              <Card className="h-full hover:shadow-md">
                <CardHeader className="space-y-3">
                  <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                    <p className="font-bengali typography-caption font-medium text-primary">
                      {value.titleBn}
                    </p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="typography-small text-muted-foreground leading-relaxed">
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
