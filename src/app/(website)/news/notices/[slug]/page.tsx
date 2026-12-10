import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Pin } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  getAcademyScopeLabel,
  getNoticeBySlug,
  getNotices,
} from "@/lib/data-service";
import { formatDisplayDate } from "@/lib/utils";

interface NoticeDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getNotices().map((notice) => ({ slug: notice.slug }));
}

export async function generateMetadata({
  params,
}: NoticeDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const notice = getNoticeBySlug(slug);
  if (!notice) return { title: "Notice Not Found" };

  return {
    title: notice.title,
    description: notice.summary,
  };
}

export default async function NoticeDetailPage({
  params,
}: NoticeDetailPageProps) {
  const { slug } = await params;
  const notice = getNoticeBySlug(slug);
  if (!notice) notFound();

  return (
    <>
      <PageHeader
        eyebrow={`Notice — ${notice.category}`}
        title={notice.title}
        titleBn={notice.titleBn}
        description={notice.summary}
        badgeLabel={getAcademyScopeLabel(notice.academyScope)}
        breadcrumbs={[
          { label: "News & Notices", href: "/news" },
          { label: "Notice Detail" },
        ]}
      />

      <SectionWrapper containerSize="narrow">
        <div className="space-y-6">
          <DemoDataBanner />

          <Card>
            <CardContent className="space-y-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 border-b border-border pb-4 typography-small text-muted-foreground">
                {notice.isPinned && (
                  <Badge variant="warning">
                    <Pin className="size-3" />
                    Pinned Notice
                  </Badge>
                )}
                <Badge variant="primary">
                  {getAcademyScopeLabel(notice.academyScope)}
                </Badge>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="size-4 text-primary" />
                  Published {formatDisplayDate(notice.publishedAt)}
                </span>
              </div>

              <div className="space-y-4">
                {notice.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="typography-body text-foreground/90 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button asChild variant="outline">
              <Link href="/news">
                <ArrowLeft className="size-4" />
                All Notices &amp; News
              </Link>
            </Button>
            <Button asChild>
              <Link href="/contact">Contact Office for Verification</Link>
            </Button>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
