import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { themeConfig } from "@/config/theme.config";
import { cn } from "@/lib/utils";
import { Breadcrumbs, type BreadcrumbTrailItem } from "./breadcrumbs";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  titleBn?: string;
  description: string;
  breadcrumbs: BreadcrumbTrailItem[];
  badgeLabel?: string;
  badgeVariant?: "primary" | "secondary" | "accent";
}

export function PageHeader({
  eyebrow,
  title,
  titleBn,
  description,
  breadcrumbs,
  badgeLabel,
  badgeVariant = "primary",
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-border bg-surface-subtle section-spacing-sm",
        themeConfig.patterns.geometricOverlayClass
      )}
    >
      <Container className="relative space-y-5">
        <Breadcrumbs items={breadcrumbs} />
        <div className="max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            {eyebrow && (
              <span className="typography-eyebrow text-primary">{eyebrow}</span>
            )}
            {badgeLabel && (
              <Badge variant={badgeVariant}>{badgeLabel}</Badge>
            )}
          </div>
          <h1 className="typography-h1 text-foreground">{title}</h1>
          {titleBn && (
            <p className="font-bengali text-lg font-medium text-primary">
              {titleBn}
            </p>
          )}
          <p className="typography-lead">{description}</p>
        </div>
      </Container>
    </section>
  );
}
