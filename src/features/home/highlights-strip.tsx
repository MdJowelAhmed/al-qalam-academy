import { Building2, Clock3, MapPin, ShieldCheck } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { layoutConfig } from "@/config/layout.config";
import type { HomeHighlightStat } from "@/data/home";

const iconMap = {
  building: Building2,
  clock: Clock3,
  map: MapPin,
  shield: ShieldCheck,
};

interface HighlightsStripProps {
  highlights: HomeHighlightStat[];
}

export function HighlightsStrip({ highlights }: HighlightsStripProps) {
  return (
    <SectionWrapper
      surface="subtle"
      spacing="sm"
      className="border-b border-border"
    >
      <div className={layoutConfig.grid.fourCol}>
        {highlights.map((item) => {
          const Icon = iconMap[item.iconName];
          return (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-border/85 bg-card p-5 shadow-xs transition-standard hover:border-primary/30 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="font-bengali typography-h4 text-foreground leading-tight">
                    {item.value}
                  </div>
                  <div className="font-bengali typography-caption font-semibold text-primary">
                    {item.label}
                  </div>
                </div>
              </div>
              <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
