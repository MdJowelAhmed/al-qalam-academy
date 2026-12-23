import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAcademyTheme } from "@/config/theme.config";
import { cn } from "@/lib/utils";
import type { Academy } from "@/types/content";

interface AcademyCardProps {
  academy: Academy;
}

export function AcademyCard({ academy }: AcademyCardProps) {
  const academyTheme = getAcademyTheme(academy.id);
  const wingLabel =
    academy.id === "english-academy" ? "একাডেমিক উইং ০১" : "একাডেমিক উইং ০২";

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border/90 transition-standard hover:-translate-y-0.5 hover:shadow-lg">
      <div className={cn("h-1.5 w-full", academyTheme.accentBarClass)} />
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        <Image
          src={academy.heroImage.src}
          alt={academy.heroImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <Badge
            variant={academyTheme.badgeVariant}
            className="font-bengali bg-card/95 backdrop-blur-xs"
          >
            {wingLabel}
          </Badge>
        </div>
      </div>

      <CardHeader className="space-y-2">
        <div className="font-bengali typography-small font-semibold text-primary">
          {academy.nameBn}
        </div>
        <CardTitle className="text-2xl">{academy.name}</CardTitle>
        <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
          {academy.summary}
        </p>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <ul className="space-y-2.5">
          {academy.highlights.slice(0, 3).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 font-bengali typography-small text-foreground/90"
            >
              <CheckCircle2
                className={cn("mt-0.5 size-4 shrink-0", academyTheme.iconTextClass)}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-2 rounded-md border border-border/60 bg-muted/60 px-3 py-2 font-bengali typography-caption text-muted-foreground">
          <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" />
          <span>{academy.campusLabel}</span>
        </div>
      </CardContent>

      <CardFooter className="border-t border-border/60 pt-5">
        <Button
          asChild
          variant={academy.id === "english-academy" ? "default" : "secondary"}
          className="w-full font-bengali"
          size="lg"
        >
          <Link href={`/${academy.slug}`}>
            {academy.nameBn} — বিস্তারিত দেখুন
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
