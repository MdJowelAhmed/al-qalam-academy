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
import { getHomePageContent, getSiteConfig } from "@/lib/data-service";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const site = getSiteConfig();
  const { heroPillars } = getHomePageContent();

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border bg-hero-gradient text-foreground section-spacing-md",
        themeConfig.patterns.geometricOverlayClass
      )}
    >
      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column — Server Component for fast LCP */}
          <div className="space-y-6 lg:col-span-6">
            {/* Institutional Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-primary/25 bg-card/90 px-4 py-1.5 shadow-xs backdrop-blur-xs">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-bengali typography-caption font-semibold text-primary">
                {site.institutionNameBn}
              </span>
            </div>

            <div className="space-y-3.5">
              <h1 className="font-bengali typography-display text-foreground leading-tight">
                আধুনিক ইংরেজি ও ইসলামী শিক্ষার{" "}
                <span className="text-hero-accent">সমন্বিত উৎকর্ষতা</span>
              </h1>
              <p className="typography-small font-medium tracking-wide text-primary/90">
                {site.institutionName} &bull; {site.tagline}
              </p>
            </div>

            <p className="font-bengali typography-lead max-w-xl leading-relaxed">
              {site.description}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" className="font-bengali">
                <Link href="/english-academy">
                  <GraduationCap className="size-4" />
                  আল-কলম ইংলিশ একাডেমি
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-bengali">
                <Link href="/madrasatul-qalam">
                  <BookOpen className="size-4" />
                  মাদরাসাতুল কলম
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="font-bengali">
                <Link href="/contact">
                  ভর্তি ও যোগাযোগ
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            {/* Compact Modern Pillars Strip */}
            <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-3">
              {heroPillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-lg border border-border/80 bg-card/85 px-3.5 py-3 shadow-xs backdrop-blur-xs transition-standard hover:border-primary/30 hover:shadow-sm"
                >
                  <div className="font-bengali typography-caption font-semibold text-primary">
                    {pillar.label}
                  </div>
                  <div className="mt-0.5 typography-small font-semibold text-foreground leading-snug">
                    {pillar.title}
                  </div>
                  <div className="mt-1 font-bengali typography-caption text-muted-foreground leading-snug">
                    {pillar.subtitle}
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
                  alt="Mufti Saiful Islam — Founder & CEO, Al Qalam Educational Institutions"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Highlighted Founder & CEO Gradient Nameplate */}
              <div className="mt-3 rounded-lg border border-accent/35 bg-founder-badge px-5 py-4 shadow-md transition-standard hover:-translate-y-0.5">
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="font-heading text-xl font-bold leading-tight text-primary-foreground sm:text-2xl lg:text-3xl">
                      Mufti Saiful Islam
                    </h2>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/20 px-3 py-1 typography-caption font-semibold uppercase tracking-wider text-accent">
                    <Award className="size-3.5" aria-hidden="true" />
                    <span>Founder &amp; CEO</span>
                  </div>
                    <p className="typography-caption text-primary-foreground/85">
                      Al Qalam English Academy &amp; Madrasatul Qalam
                    </p>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
