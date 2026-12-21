import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAcademyTheme } from "@/config/theme.config";
import type { Teacher } from "@/types/content";

interface TeacherCardProps {
  teacher: Teacher;
}

export function TeacherCard({ teacher }: TeacherCardProps) {
  const academyTheme = getAcademyTheme(teacher.academyId);

  return (
    <Card className="flex h-full flex-col overflow-hidden hover:shadow-md">
      <div className="relative aspect-[4/4] w-full overflow-hidden bg-muted">
        <Image
          src={teacher.photo.src}
          alt={teacher.photo.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-top"
        />
        <div className="absolute bottom-3 left-3">
          <Badge variant={academyTheme.badgeVariant} className="bg-card/95 backdrop-blur-xs">
            {teacher.department}
          </Badge>
        </div>
      </div>

      <CardHeader className="space-y-1.5">
        <CardTitle className="text-xl">{teacher.name}</CardTitle>
        {teacher.nameBn && (
          <p className="font-bengali typography-caption font-medium text-primary">
            {teacher.nameBn}
          </p>
        )}
        <p className="typography-small font-medium text-foreground/85">
          {teacher.role}
        </p>
        <p className="typography-caption text-muted-foreground italic">
          {teacher.qualificationPlaceholder}
        </p>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="typography-small text-muted-foreground leading-relaxed">
          {teacher.bio}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {teacher.specialties.map((item) => (
            <Badge key={item} variant="muted">
              {item}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
