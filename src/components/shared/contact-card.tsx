import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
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
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { AcademyContactDetails } from "@/types/content";

interface ContactCardProps {
  contact: AcademyContactDetails;
}

export function ContactCard({ contact }: ContactCardProps) {
  const academyTheme = getAcademyTheme(contact.academyId);
  const whatsappHref = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Assalamu Alaikum, I would like to inquire about ${contact.academyName}.`
  );

  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <div className={cn("h-1.5 w-full", academyTheme.accentBarClass)} />
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Badge variant={academyTheme.badgeVariant}>
            {contact.academyName}
          </Badge>
          {contact.isPlaceholderData && (
            <Badge variant="muted">Sample Contact</Badge>
          )}
        </div>
        <CardTitle className="text-xl">{contact.officeTitle}</CardTitle>
        <p className="font-bengali typography-small font-medium text-primary">
          {contact.academyNameBn}
        </p>
      </CardHeader>

      <CardContent className="flex-1 space-y-3.5 typography-small">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
          <span className="text-muted-foreground">{contact.address}</span>
        </div>
        <div className="flex items-center gap-3">
          <Phone className="size-4 shrink-0 text-primary" />
          <a
            href={`tel:${contact.phone.replace(/\s+/g, "")}`}
            className="font-medium text-foreground transition-standard hover:text-primary"
          >
            {contact.phone}
          </a>
        </div>
        <div className="flex items-center gap-3">
          <Mail className="size-4 shrink-0 text-primary" />
          <a
            href={`mailto:${contact.email}`}
            className="font-medium text-foreground transition-standard hover:text-primary break-all"
          >
            {contact.email}
          </a>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
          <span className="text-muted-foreground">{contact.officeHours}</span>
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap gap-2.5 border-t border-border/60 pt-4">
        <Button
          asChild
          variant={contact.academyId === "english-academy" ? "default" : "secondary"}
          size="sm"
          className="flex-1"
        >
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="size-4" />
            WhatsApp
          </a>
        </Button>
        <Button asChild variant="outline" size="sm" className="flex-1">
          <a href={`tel:${contact.phone.replace(/\s+/g, "")}`}>
            <Phone className="size-4" />
            Call Office
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
