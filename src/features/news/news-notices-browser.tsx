"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Pin } from "lucide-react";
import { NewsCard } from "@/components/shared/news-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { layoutConfig } from "@/config/layout.config";
import { getAcademyScopeLabel } from "@/lib/data-service";
import { formatDisplayDate } from "@/lib/utils";
import type { NewsArticle, Notice } from "@/types/content";

interface NewsNoticesBrowserProps {
  notices: Notice[];
  articles: NewsArticle[];
}

export function NewsNoticesBrowser({
  notices,
  articles,
}: NewsNoticesBrowserProps) {
  return (
    <Tabs defaultValue="notices" className="w-full">
      <TabsList>
        <TabsTrigger value="notices">
          Official Notices ({notices.length})
        </TabsTrigger>
        <TabsTrigger value="news">
          News &amp; Stories ({articles.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="notices" className="space-y-4">
        {notices.map((notice) => {
          const badgeVariant =
            notice.academyScope === "english-academy"
              ? "primary"
              : notice.academyScope === "madrasatul-qalam"
                ? "secondary"
                : "accent";

          return (
            <Card key={notice.id} className="hover:shadow-md">
              <CardHeader className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {notice.isPinned && (
                      <Badge variant="warning">
                        <Pin className="size-3" />
                        Pinned
                      </Badge>
                    )}
                    <Badge variant={badgeVariant}>
                      {getAcademyScopeLabel(notice.academyScope)}
                    </Badge>
                    <Badge variant="muted">{notice.category}</Badge>
                  </div>
                  <span className="inline-flex items-center gap-1.5 typography-caption text-muted-foreground">
                    <CalendarDays className="size-3.5 text-primary" />
                    {formatDisplayDate(notice.publishedAt)}
                  </span>
                </div>

                <CardTitle className="text-xl">
                  <Link
                    href={`/news/notices/${notice.slug}`}
                    className="transition-standard hover:text-primary"
                  >
                    {notice.title}
                  </Link>
                </CardTitle>
                {notice.titleBn && (
                  <p className="font-bengali typography-small font-medium text-primary">
                    {notice.titleBn}
                  </p>
                )}
              </CardHeader>
              <CardContent className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <p className="typography-small text-muted-foreground leading-relaxed max-w-3xl">
                  {notice.summary}
                </p>
                <Link
                  href={`/news/notices/${notice.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 typography-small font-medium text-primary transition-standard hover:gap-2.5"
                >
                  Read notice
                  <ArrowRight className="size-4" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </TabsContent>

      <TabsContent value="news">
        <div className={layoutConfig.grid.threeCol}>
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
