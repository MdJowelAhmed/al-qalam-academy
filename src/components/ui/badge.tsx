import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 typography-caption font-medium transition-standard",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground",
        primary:
          "border-primary/20 bg-primary/10 text-primary",
        secondary:
          "border-secondary/20 bg-secondary/10 text-secondary",
        accent:
          "border-accent/35 bg-accent/20 text-accent-foreground",
        outline:
          "border-border bg-card text-foreground",
        muted:
          "border-border/60 bg-muted text-muted-foreground",
        warning:
          "border-warning/35 bg-warning/15 text-warning-foreground",
        info:
          "border-info/25 bg-info/10 text-info",
        success:
          "border-success/25 bg-success/10 text-success",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
