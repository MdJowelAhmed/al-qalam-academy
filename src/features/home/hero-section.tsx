import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Button } from "@/components/ui/button";
import { themeConfig } from "@/config/theme.config";
import { getSiteConfig } from "@/lib/data-service";
import { cn } from "@/lib/utils";

const heroPillars = [
  {
    label: "Wing A",
    title: "English Academy",
    sub: "Modern English Medium",
  },
  {
    label: "Wing B",
    title: "Madrasatul Qalam",
    sub: "Quran, Hifz & Islamic Studies",
  },
  {
    label: "Ethos",
    title: "Knowledge & Adab",
    sub: "Balanced Moral Character",
  },
];

export function HeroSection() {
  const site = getSiteConfig();

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border bg-hero-gradient text-foreground section-spacing-md",
        themeConfig.patterns.geometricOverlayClass
      )}
    >
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <MotionReveal className="space-y-6 lg:col-span-6">
            {/* Institutional Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/20 bg-card/85 px-4 py-1.5 shadow-xs backdrop-blur-xs">
              <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
              <span className="font-bengali typography-caption font-semibold text-primary">
                {site.institutionNameBn}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="typography-display text-foreground">
                Nurturing Excellence in{" "}
                <span className="text-hero-accent">
                  Modern &amp; Islamic Education
                </span>
              </h1>
              <p className="font-bengali text-base font-medium text-primary sm:text-lg">
                {site.taglineBn}
              </p>
            </div>

            <p className="typography-lead max-w-xl">{site.description}</p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg">
                <Link href="/english-academy">
                  <GraduationCap className="size-4" />
                  English Academy
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/madrasatul-qalam">
                  <BookOpen className="size-4" />
                  Madrasatul Qalam
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">
                  Admissions
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            {/* Compact Modern Pillars Strip */}
            <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-3">
              {heroPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-border/80 bg-card/80 px-3.5 py-3 shadow-xs backdrop-blur-xs"
                >
                  <div className="typography-caption font-semibold uppercase tracking-wider text-primary">
                    {pillar.label}
                  </div>
                  <div className="typography-small font-semibold text-foreground">
                    {pillar.title}
                  </div>
                  <div className="typography-caption text-muted-foreground">
                    {pillar.sub}
                  </div>
                </div>
              ))}
            </div>
          </MotionReveal>

          {/* Featured Portrait Card — Mufti Saiful Rahman */}
          <MotionReveal preset="scale" delay={0.1} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-border bg-card p-3 shadow-elevated">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
                <Image
                  src="/images/home-mufti-saiful-rahman.jpg"
                  alt="Mufti Saiful Rahman — Al Qalam Educational Institutions"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-secondary/85 via-secondary/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                  <div className="rounded-lg border border-primary-foreground/15 bg-secondary/80 px-4 py-2.5 backdrop-blur-md">
                    <div className="font-heading text-lg font-bold leading-tight text-primary-foreground">
                      Mufti Saiful Rahman
                    </div>
                    <div className="typography-caption font-medium text-accent">
                      Al Qalam Educational Institutions
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Wing Switcher Cards */}
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Link
                  href="/english-academy"
                  className="group flex items-center justify-between gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3.5 transition-standard hover:bg-primary/10"
                >
                  <div>
                    <div className="typography-caption font-semibold text-primary">
                      Academic Wing A
                    </div>
                    <div className="typography-small font-semibold text-foreground">
                      Al Qalam English Academy
                    </div>
                    <div className="typography-caption text-muted-foreground">
                      English-medium curriculum
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/madrasatul-qalam"
                  className="group flex items-center justify-between gap-3 rounded-lg border border-secondary/20 bg-secondary/5 p-3.5 transition-standard hover:bg-secondary/10"
                >
                  <div>
                    <div className="typography-caption font-semibold text-secondary">
                      Academic Wing B
                    </div>
                    <div className="typography-small font-semibold text-foreground">
                      Madrasatul Qalam
                    </div>
                    <div className="typography-caption text-muted-foreground">
                      Quranic &amp; Islamic studies
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 shrink-0 text-secondary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
