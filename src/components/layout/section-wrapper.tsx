import * as React from "react";
import {
  layoutConfig,
  type ContainerSize,
  type SectionSpacing,
} from "@/config/layout.config";
import { themeConfig } from "@/config/theme.config";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionSurface = "default" | "subtle" | "secondary" | "primary";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: SectionSpacing;
  surface?: SectionSurface;
  containerSize?: ContainerSize;
  withPattern?: boolean;
  noContainer?: boolean;
}

const surfaceClasses: Record<SectionSurface, string> = {
  default: "bg-background text-foreground",
  subtle: "bg-surface-subtle text-foreground border-y border-border/60",
  secondary: "bg-secondary text-secondary-foreground",
  primary: "bg-primary text-primary-foreground",
};

export function SectionWrapper({
  spacing = "default",
  surface = "default",
  containerSize = "default",
  withPattern = false,
  noContainer = false,
  className,
  children,
  ...props
}: SectionWrapperProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden",
        layoutConfig.section[spacing],
        surfaceClasses[surface],
        withPattern && themeConfig.patterns.geometricOverlayClass,
        className
      )}
      {...props}
    >
      {noContainer ? children : <Container size={containerSize}>{children}</Container>}
    </section>
  );
}
