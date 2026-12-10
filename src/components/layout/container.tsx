import * as React from "react";
import { layoutConfig, type ContainerSize } from "@/config/layout.config";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  as?: "div" | "section" | "article" | "header" | "footer";
}

export function Container({
  size = "default",
  as: Component = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(layoutConfig.container[size], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
