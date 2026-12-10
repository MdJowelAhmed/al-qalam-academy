import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  titleBn?: string;
  description?: string;
  align?: "left" | "center";
  inverted?: boolean;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  titleBn,
  description,
  align = "left",
  inverted = false,
  action,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4",
        isCentered
          ? "mx-auto max-w-3xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className={cn("space-y-3", !isCentered && "max-w-2xl")}>
        {eyebrow && (
          <div
            className={cn(
              "inline-flex items-center gap-2 typography-eyebrow",
              inverted ? "text-accent" : "text-primary"
            )}
          >
            <span
              className={cn(
                "h-px w-6",
                inverted ? "bg-accent" : "bg-primary"
              )}
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </div>
        )}
        <h2
          className={cn(
            "typography-h2",
            inverted ? "text-secondary-foreground" : "text-foreground"
          )}
        >
          {title}
        </h2>
        {titleBn && (
          <p
            className={cn(
              "font-bengali typography-small font-medium",
              inverted ? "text-accent" : "text-primary"
            )}
          >
            {titleBn}
          </p>
        )}
        {description && (
          <p
            className={cn(
              "typography-lead",
              inverted
                ? "text-secondary-foreground/80"
                : "text-muted-foreground"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
