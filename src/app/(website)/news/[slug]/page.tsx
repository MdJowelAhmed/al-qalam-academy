import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getAcademyScopeLabel,
  getNewsArticles,
  getNewsBySlug,
} from "@/lib/data-service";
import { formatDisplayDate } from "@/lib/utils";

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getNewsArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        description={article.summary}
        badgeLabel={getAcademyScopeLabel(article.academyScope)}
        breadcrumbs={[
          { label: "News & Notices", href: "/news" },
          { label: article.title },
        ]}
      />

      <SectionWrapper containerSize="narrow">
        <article className="space-y-8">
          <DemoDataBanner />

          <div className="flex flex-wrap items-center gap-4 typography-small text-muted-foreground">
            <Badge variant="primary">
              {getAcademyScopeLabel(article.academyScope)}
            </Badge>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-4 text-primary" />
              {formatDisplayDate(article.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-primary" />
              {article.readTime}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-muted shadow-card">
            <Image
              src={article.image.src}
              alt={article.image.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-cover"
            />
          </div>

          <div className="space-y-5">
            {article.body.map((paragraph) => (
              <p
                key={paragraph}
                className="typography-body text-foreground/90 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="border-t border-border pt-6">
            <Button asChild variant="outline">
              <Link href="/news">
                <ArrowLeft className="size-4" />
                Back to News &amp; Notices
              </Link>
            </Button>
          </div>
        </article>
      </SectionWrapper>
    </>
  );
}
