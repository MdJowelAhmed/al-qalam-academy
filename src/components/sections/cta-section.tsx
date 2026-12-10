import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Button } from "@/components/ui/button";
import { getSiteConfig } from "@/lib/data-service";
import { buildWhatsAppUrl } from "@/lib/utils";

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  whatsappNumber?: string;
  whatsappMessage?: string;
}

export function CTASection({
  eyebrow = "Begin Your Child's Journey",
  title = "Speak with Our Admissions & Guidance Offices",
  description = "Have questions about Al Qalam English Academy or Madrasatul Qalam? Connect with the appropriate academy office for verified schedules, curriculum guidance, and campus visits.",
  primaryCtaLabel = "Contact & Inquiry",
  primaryCtaHref = "/contact",
  whatsappNumber,
  whatsappMessage = "Assalamu Alaikum, I would like to learn more about admissions at Al Qalam Educational Institutions.",
}: CTASectionProps) {
  const site = getSiteConfig();
  const targetWhatsapp = buildWhatsAppUrl(
    whatsappNumber ?? site.whatsappNumber,
    whatsappMessage
  );

  return (
    <SectionWrapper surface="secondary" spacing="default" withPattern>
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl space-y-3">
          <div className="typography-eyebrow text-accent">{eyebrow}</div>
          <h2 className="typography-h2 text-secondary-foreground">{title}</h2>
          <p className="typography-lead text-secondary-foreground/80">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg" variant="accent">
            <Link href={primaryCtaHref}>
              {primaryCtaLabel}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-secondary-foreground/25 bg-secondary-foreground/10 text-secondary-foreground hover:bg-secondary-foreground/20 hover:text-secondary-foreground"
          >
            <a
              href={targetWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-4" />
              WhatsApp Office
            </a>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
