import Link from "next/link";
import { ArrowRight, MapPin, Quote, Star } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { layoutConfig } from "@/config/layout.config";
import type { HomeStudentHighlight } from "@/data/home";

interface StudentTrustSectionProps {
  reviews: HomeStudentHighlight[];
}

export function StudentTrustSection({ reviews }: StudentTrustSectionProps) {
  return (
    <SectionWrapper>
      <SectionHeading
        eyebrow="শিক্ষার্থীদের অনুভূতি"
        title="সারাদেশের শিক্ষার্থীদের আস্থা ও অভিজ্ঞতা"
        description="ঢাকা, সিলেট, চট্টগ্রাম, দিনাজপুর, খুলনাসহ বাংলাদেশের বিভিন্ন জেলা থেকে আগত শিক্ষার্থীদের বাস্তব অনুভূতি।"
        action={
          <Button asChild variant="outline" className="font-bengali">
            <Link href="/english-academy#student-reviews">
              বাংলাদেশ ম্যাপে আরও রিভিউ দেখুন
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        }
      />

      <div className={layoutConfig.grid.threeCol}>
        {reviews.map((review, index) => (
          <MotionReveal key={review.id} delay={index * 0.06}>
            <Card className="flex h-full flex-col border-border/85 transition-standard hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
              <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
                <div className="flex items-center gap-0.5 text-accent" aria-label="৫ স্টার রেটিং">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="size-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <Quote className="size-5 text-primary/30" aria-hidden="true" />
              </CardHeader>

              <CardContent className="flex-1">
                <p className="font-bengali typography-small text-foreground/90 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </CardContent>

              <CardFooter className="flex items-center justify-between gap-2 border-t border-border/60 pt-4">
                <div>
                  <div className="font-bengali typography-small font-semibold text-foreground">
                    {review.studentName}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 font-bengali typography-caption text-muted-foreground">
                    <MapPin className="size-3 text-primary" aria-hidden="true" />
                    <span>{review.district}</span>
                  </div>
                </div>
                <Badge variant="outline" className="font-bengali">
                  {review.batchName}
                </Badge>
              </CardFooter>
            </Card>
          </MotionReveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
