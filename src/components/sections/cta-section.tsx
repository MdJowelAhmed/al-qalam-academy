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
  eyebrow = "ভর্তি ও পরামর্শ",
  title = "আপনার শিক্ষাজীবনের নতুন অধ্যায় শুরু করুন আজই",
  description = "Al Qalam English Academy (অফলাইন/অনলাইন ৪০ দিনের ব্যাচ) অথবা Madrasatul Qalam সম্পর্কে ভর্তি, সময়সূচি ও ক্যাম্পাস ভিজিটের জন্য সরাসরি আমাদের অফিসে যোগাযোগ করুন।",
  primaryCtaLabel = "যোগাযোগ ও ভর্তি তথ্য",
  primaryCtaHref = "/contact",
  whatsappNumber,
  whatsappMessage = "আসসালামু আলাইকুম, আমি আল-কলম এডুকেশনাল ইনস্টিটিউশনস-এর ভর্তি ও কোর্স সম্পর্কে জানতে চাই।",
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
          <div className="font-bengali typography-eyebrow text-accent">
            {eyebrow}
          </div>
          <h2 className="font-bengali typography-h2 text-secondary-foreground">
            {title}
          </h2>
          <p className="font-bengali typography-lead text-secondary-foreground/85 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild size="lg" variant="accent" className="font-bengali">
            <Link href={primaryCtaHref}>
              {primaryCtaLabel}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="font-bengali border-secondary-foreground/25 bg-secondary-foreground/10 text-secondary-foreground hover:bg-secondary-foreground/20 hover:text-secondary-foreground"
          >
            <a
              href={targetWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-4" />
              হোয়াটসঅ্যাপে যোগাযোগ
            </a>
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
}
