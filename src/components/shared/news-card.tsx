import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAcademyScopeLabel } from "@/lib/data-service";
import { formatDisplayDate } from "@/lib/utils";
import type { NewsArticle } from "@/types/content";

interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  const badgeVariant =
    article.academyScope === "english-academy"
      ? "primary"
      : article.academyScope === "madrasatul-qalam"
        ? "secondary"
        : "accent";

  return (
    <Card className="group flex h-full flex-col overflow-hidden hover:shadow-md">
      <Link
        href={`/news/${article.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-muted"
      >
        <Image
          src={article.image.src}
          alt={article.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <Badge variant={badgeVariant} className="bg-card/95 backdrop-blur-xs">
            {getAcademyScopeLabel(article.academyScope)}
          </Badge>
        </div>
      </Link>

      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 typography-caption text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3.5 text-primary" />
            {formatDisplayDate(article.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5 text-primary" />
            {article.readTime}
          </span>
        </div>
        <CardTitle className="text-xl transition-standard group-hover:text-primary">
          <Link href={`/news/${article.slug}`}>{article.title}</Link>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="typography-small text-muted-foreground leading-relaxed">
          {article.summary}
        </p>
      </CardContent>

      <CardFooter className="border-t border-border/60 pt-4">
        <Link
          href={`/news/${article.slug}`}
          className="inline-flex items-center gap-1.5 typography-small font-medium text-primary transition-standard hover:gap-2.5"
        >
          Read full article
          <ArrowRight className="size-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
