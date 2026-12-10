import Image from "next/image";
import { CalendarDays, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAcademyScopeLabel } from "@/lib/data-service";
import { formatDisplayDate } from "@/lib/utils";
import type { Activity } from "@/types/content";

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const badgeVariant =
    activity.academyScope === "english-academy"
      ? "primary"
      : activity.academyScope === "madrasatul-qalam"
        ? "secondary"
        : "accent";

  return (
    <Card className="group flex h-full flex-col overflow-hidden hover:shadow-md">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <Image
          src={activity.image.src}
          alt={activity.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <Badge variant={badgeVariant} className="bg-card/95 backdrop-blur-xs">
            {getAcademyScopeLabel(activity.academyScope)}
          </Badge>
          <Badge variant="outline" className="bg-card/90 backdrop-blur-xs">
            {activity.category}
          </Badge>
        </div>
      </div>

      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 typography-caption text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-primary" />
            {formatDisplayDate(activity.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-primary" />
            {activity.location}
          </span>
        </div>
        <CardTitle className="text-xl">{activity.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="typography-small text-muted-foreground leading-relaxed">
          {activity.summary}
        </p>
      </CardContent>
    </Card>
  );
}
