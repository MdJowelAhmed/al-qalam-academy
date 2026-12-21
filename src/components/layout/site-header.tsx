import Image from "next/image";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { layoutConfig } from "@/config/layout.config";
import { getMainNavigation, getSiteConfig } from "@/lib/data-service";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { MainNavigation } from "./main-navigation";
import { MobileNavigation } from "./mobile-navigation";

export function SiteHeader() {
  const site = getSiteConfig();
  const navItems = getMainNavigation();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-card/95 backdrop-blur-md">
      {/* Subtle Top Institutional Utility Bar */}
      <div className="hidden border-b border-border/60 bg-secondary text-secondary-foreground md:block">
        <Container className="flex items-center justify-between py-2 typography-caption">
          <div className="flex items-center gap-4">
            <span className="font-bengali text-secondary-foreground/90">
              {site.institutionNameBn}
            </span>
            <span className="text-secondary-foreground/40">|</span>
            <span className="text-secondary-foreground/85">{site.tagline}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${site.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 text-secondary-foreground/90 transition-standard hover:text-accent"
            >
              <Phone className="size-3.5" />
              <span>{site.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${site.primaryEmail}`}
              className="inline-flex items-center gap-1.5 text-secondary-foreground/90 transition-standard hover:text-accent"
            >
              <Mail className="size-3.5" />
              <span>{site.primaryEmail}</span>
            </a>
          </div>
        </Container>
      </div>

      {/* Primary Navigation Row */}
      <Container
        className={cn(
          "flex items-center justify-between gap-4",
          layoutConfig.header.heightClass
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none"
        >
          <div className="relative h-10 w-12 shrink-0">
            <Image
              src="/images/al-qalam-logo.png"
              alt="Al Qalam Educational Institutions Logo"
              fill
              sizes="48px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold leading-tight text-foreground sm:text-xl">
              Al Qalam
            </span>
            <span className="typography-caption text-muted-foreground">
              Educational Institutions
            </span>
          </div>
        </Link>

        <MainNavigation items={navItems} />

        <div className="flex items-center gap-2.5">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">Admissions Inquiry</Link>
          </Button>
          <MobileNavigation items={navItems} site={site} />
        </div>
      </Container>
    </header>
  );
}
