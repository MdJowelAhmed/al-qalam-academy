import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface DemoDataBannerProps {
  message?: string;
  className?: string;
}

export function DemoDataBanner({ message, className }: DemoDataBannerProps) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-lg border border-info/25 bg-info/10 px-4 py-3 text-foreground",
        className
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-info" aria-hidden="true" />
      <p className="typography-caption text-foreground/90 leading-relaxed">
        {message ??
          "Illustrative Preview Data: Sample schedules, contact numbers, faculty profiles, and notices shown on this page are mock placeholders pending official institutional verification."}
      </p>
    </div>
  );
}
