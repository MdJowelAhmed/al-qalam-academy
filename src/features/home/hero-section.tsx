import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  GraduationCap,
} from "lucide-react";
import { Container } from "@/components/layout/container";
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
          {/* Editorial Copy Column — renders immediately for fast LCP */}
          <div className="space-y-6 lg:col-span-6">
            {/* Institutional Pill */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/20 bg-card/85 px-4 py-1.5 shadow-xs backdrop-blur-xs">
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
          </div>

          {/* Featured Portrait Card — Founder & CEO */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-border bg-card p-3 shadow-elevated">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted">
                <Image
                  src="/images/home-mufti-saiful-rahman.jpg"
                  alt="Mufti Saifur Rahman — Founder & CEO, Al Qalam Educational Institutions"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Highlighted Founder & CEO Gradient Nameplate */}
              <div className="mt-3 rounded-lg border border-accent/35 bg-founder-badge px-5 py-4 shadow-md transition-standard hover:-translate-y-0.5">
                <div className="relative z-10 space-y-1">
                 
                  <h2 className="font-heading text-xl font-bold leading-tight text-primary-foreground sm:text-2xl lg:text-3xl">
                    Mufti Saifur Islam
                  </h2>
                   <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-2.5 py-0.5 typography-caption font-semibold uppercase tracking-wider text-accent">
                    <Award className="size-3.5" aria-hidden="true" />
                    <span>Founder &amp; CEO</span>
                  </div>
                  <p className="typography-caption text-primary-foreground/80">
                    Al Qalam English Academy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
