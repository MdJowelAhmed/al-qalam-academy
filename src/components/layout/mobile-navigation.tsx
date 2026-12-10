"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { NavigationLink, SiteConfig } from "@/types/content";

interface MobileNavigationProps {
  items: NavigationLink[];
  site: SiteConfig;
}

export function MobileNavigation({ items, site }: MobileNavigationProps) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const whatsappHref = buildWhatsAppUrl(
    site.whatsappNumber,
    "Assalamu Alaikum, I would like to inquire about Al Qalam Educational Institutions."
  );

  return (
    <div className="lg:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            aria-label="Open navigation menu"
          >
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="overflow-y-auto">
          <SheetHeader className="border-b border-border pb-4">
            <SheetTitle className="text-primary">
              {site.institutionName}
            </SheetTitle>
            <SheetDescription className="font-bengali">
              {site.institutionNameBn}
            </SheetDescription>
          </SheetHeader>

          <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col gap-1">
            {items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href;

              if (item.children && item.children.length > 0) {
                return (
                  <div key={item.id} className="my-1 space-y-1">
                    <div className="px-3 py-1.5 typography-eyebrow text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="ml-2 flex flex-col gap-1 border-l-2 border-primary/25 pl-3">
                      {item.children.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <Link
                            key={child.id}
                            href={child.href}
                            className={cn(
                              "rounded-md px-3 py-2 typography-small font-medium text-foreground transition-standard hover:bg-muted hover:text-primary",
                              childActive && "bg-primary/10 text-primary"
                            )}
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-2.5 typography-small font-medium text-foreground transition-standard hover:bg-muted hover:text-primary",
                    isActive && "bg-primary/10 text-primary"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto space-y-2.5 border-t border-border pt-6">
            <Button asChild className="w-full" variant="default">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                WhatsApp Inquiry
              </a>
            </Button>
            <Button asChild className="w-full" variant="outline">
              <a href={`tel:${site.primaryPhone.replace(/\s+/g, "")}`}>
                <Phone className="size-4" />
                {site.primaryPhone}
              </a>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
