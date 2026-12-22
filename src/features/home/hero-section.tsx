import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { themeConfig } from "@/config/theme.config";
import { getSiteConfig } from "@/lib/data-service";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const site = getSiteConfig();

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border bg-surface-subtle section-spacing-md",
        themeConfig.patterns.geometricOverlayClass
      )}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Copy Column */}
          <MotionReveal className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="primary">Al Qalam English Academy</Badge>
              <Badge variant="secondary">Madrasatul Qalam</Badge>
            </div>

            <div className="space-y-3">
              <p className="font-bengali text-base font-semibold text-primary sm:text-lg">
                {site.institutionNameBn}
              </p>
              <h1 className="typography-display text-foreground">
                {site.tagline}
              </h1>
              <p className="font-bengali typography-small font-medium text-muted-foreground">
                {site.taglineBn}
              </p>
            </div>

            <p className="typography-lead max-w-xl">{site.description}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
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
                  Admissions Inquiry
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="flex items-start gap-2.5 pt-2 typography-caption text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{site.demoNotice}</span>
            </div>
          </MotionReveal>

          {/* Featured Institutional Portrait Banner — Mufti Saiful Rahman */}
          <MotionReveal preset="scale" delay={0.1} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-border bg-card p-3 shadow-elevated">
              <div className="relative aspect-[5/4] w-full overflow-hidden rounded-lg bg-secondary/10">
                <Image
                  src="/images/home-mufti-saiful-rahman.jpg"
                  alt="Mufti Saiful Rahman — Al Qalam Educational Institutions"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-secondary/85 via-secondary/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div className="rounded-md bg-secondary/80 px-3.5 py-2 backdrop-blur-xs">
                    <div className="font-heading text-base font-bold leading-tight text-secondary-foreground">
                      Mufti Saiful Rahman
                    </div>
                    <div className="typography-caption text-accent">
                      Al Qalam Educational Institutions
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <Link
                  href="/english-academy"
                  className="group rounded-md border border-primary/20 bg-primary/5 p-3.5 transition-standard hover:bg-primary/10"
                >
                  <div className="typography-caption font-semibold text-primary">
                    Academic Wing A
                  </div>
                  <div className="typography-small font-semibold text-foreground group-hover:text-primary transition-standard">
                    Al Qalam English Academy
                  </div>
                  <div className="typography-caption text-muted-foreground">
                    Modern English-medium curriculum
                  </div>
                </Link>

                <Link
                  href="/madrasatul-qalam"
                  className="group rounded-md border border-secondary/20 bg-secondary/5 p-3.5 transition-standard hover:bg-secondary/10"
                >
                  <div className="typography-caption font-semibold text-secondary">
                    Academic Wing B
                  </div>
                  <div className="typography-small font-semibold text-foreground group-hover:text-secondary transition-standard">
                    Madrasatul Qalam
                  </div>
                  <div className="typography-caption text-muted-foreground">
                    Quranic, Hifz &amp; Islamic scholarship
                  </div>
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}
