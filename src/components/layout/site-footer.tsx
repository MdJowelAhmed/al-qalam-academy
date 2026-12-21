import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  getAcademyContacts,
  getFooterNavigation,
  getSiteConfig,
} from "@/lib/data-service";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Container } from "./container";

export function SiteFooter() {
  const site = getSiteConfig();
  const footerNav = getFooterNavigation();
  const contacts = getAcademyContacts();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <Container className="section-spacing-sm">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-11 w-12 shrink-0 rounded-lg bg-card/95 p-1">
                <Image
                  src="/images/al-qalam-logo.png"
                  alt="Al Qalam Educational Institutions Logo"
                  fill
                  sizes="48px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <div className="font-heading text-xl font-bold leading-tight text-secondary-foreground">
                  {site.institutionName}
                </div>
                <div className="font-bengali typography-caption text-accent">
                  {site.institutionNameBn}
                </div>
              </div>
            </Link>
            <p className="typography-small text-secondary-foreground/80 leading-relaxed">
              {site.description}
            </p>
            <p className="typography-caption text-secondary-foreground/65">
              {site.demoNotice}
            </p>
          </div>

          {/* Institutions Links */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="typography-eyebrow text-accent">Institutions</h3>
            <ul className="space-y-2.5">
              {footerNav.institutions.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="typography-small text-secondary-foreground/80 transition-standard hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Life Links */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="typography-eyebrow text-accent">Campus Life</h3>
            <ul className="space-y-2.5">
              {footerNav.campusLife.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="typography-small text-secondary-foreground/80 transition-standard hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Separated Academy Contacts */}
          <div className="space-y-4 lg:col-span-4">
            <h3 className="typography-eyebrow text-accent">
              Academy Offices (Sample)
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="rounded-lg border border-secondary-foreground/15 bg-secondary-foreground/5 p-3.5 space-y-1.5"
                >
                  <div className="typography-small font-semibold text-secondary-foreground">
                    {contact.academyName}
                  </div>
                  <div className="flex items-start gap-2 typography-caption text-secondary-foreground/75">
                    <MapPin className="mt-0.5 size-3.5 shrink-0 text-accent" />
                    <span>{contact.address}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 typography-caption">
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-1.5 text-secondary-foreground/85 transition-standard hover:text-accent"
                    >
                      <Phone className="size-3.5 text-accent" />
                      {contact.phone}
                    </a>
                    <a
                      href={buildWhatsAppUrl(
                        contact.whatsappNumber,
                        `Assalamu Alaikum, I would like information about ${contact.academyName}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-secondary-foreground/85 transition-standard hover:text-accent"
                    >
                      <MessageCircle className="size-3.5 text-accent" />
                      WhatsApp
                    </a>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-1.5 text-secondary-foreground/85 transition-standard hover:text-accent"
                    >
                      <Mail className="size-3.5 text-accent" />
                      Email
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-secondary-foreground/15">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-center typography-caption text-secondary-foreground/70 sm:flex-row sm:text-left">
          <p>
            © {currentYear} {site.institutionName}. All rights reserved.
          </p>
          <p>
            Public Website Preview — Built with Mock Data for Review
          </p>
        </Container>
      </div>
    </footer>
  );
}
