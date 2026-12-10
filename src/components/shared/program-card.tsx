import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, GraduationCap } from "lucide-react";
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
import { getAcademyScopeLabel } from "@/lib/data-service";
import { cn } from "@/lib/utils";
import type { Program } from "@/types/content";

interface ProgramCardProps {
  program: Program;
  showAcademyBadge?: boolean;
}

export function ProgramCard({
  program,
  showAcademyBadge = true,
}: ProgramCardProps) {
  const academyTheme = getAcademyTheme(program.academyId);

  return (
    <Card className="flex h-full flex-col hover:shadow-md">
      <CardHeader className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {showAcademyBadge && (
            <Badge variant={academyTheme.badgeVariant}>
              {getAcademyScopeLabel(program.academyId)}
            </Badge>
          )}
          <Badge variant="muted">{program.category}</Badge>
        </div>
        <CardTitle className="text-xl">{program.title}</CardTitle>
        {program.titleBn && (
          <p className="font-bengali typography-caption font-medium text-primary">
            {program.titleBn}
          </p>
        )}
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="typography-small text-muted-foreground leading-relaxed">
          {program.summary}
        </p>

        <div className="grid grid-cols-1 gap-2 rounded-md border border-border/70 bg-muted/40 p-3 typography-caption text-foreground/90">
          <div className="flex items-center gap-2">
            <GraduationCap className="size-3.5 text-primary shrink-0" />
            <span>
              <strong>Level:</strong> {program.level}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="size-3.5 text-primary shrink-0" />
            <span>
              <strong>Schedule:</strong> {program.schedule}
            </span>
          </div>
        </div>

        <ul className="space-y-1.5">
          {program.outcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-2 typography-caption text-muted-foreground"
            >
              <CheckCircle2
                className={cn("mt-0.5 size-3.5 shrink-0", academyTheme.iconTextClass)}
                aria-hidden="true"
              />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="border-t border-border/60 pt-4">
        <Button asChild variant="ghost" size="sm" className="px-0 text-primary hover:bg-transparent hover:text-primary/80">
          <Link href={`/contact?academy=${program.academyId}&program=${program.slug}`}>
            Inquire about this program
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
