import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { CampusVideoPlayer } from "@/components/shared/campus-video-player";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { HomeCampusPhoto } from "@/data/home";
import type { VideoAsset } from "@/types/content";

interface CampusShowcaseSectionProps {
  video?: VideoAsset;
  photos: HomeCampusPhoto[];
}

export function CampusShowcaseSection({
  video,
  photos,
}: CampusShowcaseSectionProps) {
  return (
    <SectionWrapper>
      <SectionHeading
        eyebrow="ক্যাম্পাস ও ক্লাস পরিবেশ"
        title="আমাদের বাস্তব পাঠদান ও শিক্ষার্থীদের কার্যক্রম"
        description="শালীন ও প্রাণবন্ত ইসলামী পরিবেশে সরাসরি অফলাইন ক্লাস, স্পোকেন প্র্যাকটিস, প্রেজেন্টেশন এবং কুরআন ও তারবিয়াহর কিছু খণ্ডচিত্র।"
        action={
          <Button asChild variant="outline" className="font-bengali">
            <Link href="/gallery">
              সম্পূর্ণ গ্যালারি দেখুন
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Click-to-Play Outdoor Student Activity Video */}
        {video ? (
          <MotionReveal className="flex flex-col lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-card p-3.5 shadow-card">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 px-1">
                  <Badge variant="outline" className="font-bengali gap-1.5">
                    <PlayCircle className="size-3.5 text-primary" aria-hidden="true" />
                    ক্যাম্পাস ভিডিও
                  </Badge>
                  <span className="font-bengali typography-caption text-muted-foreground">
                    আল-কলম ইংলিশ একাডেমি
                  </span>
                </div>
                <CampusVideoPlayer video={video} />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3.5 px-1">
                <p className="font-bengali typography-small text-muted-foreground">
                  {video.caption}
                </p>
                <Button asChild size="sm" variant="ghost" className="font-bengali text-primary">
                  <Link href="/english-academy">
                    অফলাইন কোর্স দেখুন
                    <ArrowRight className="size-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </MotionReveal>
        ) : null}

        {/* Right: 2x2 Real Campus & Classroom Photo Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          {photos.map((photo, index) => (
            <MotionReveal key={photo.id} delay={index * 0.05}>
              <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xs transition-standard hover:-translate-y-0.5 hover:shadow-md">
                <div className="relative aspect-16/10 w-full overflow-hidden bg-muted">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3">
                    <Badge
                      variant="secondary"
                      className="bg-secondary/90 text-secondary-foreground backdrop-blur-xs"
                    >
                      {photo.tag}
                    </Badge>
                  </div>
                </div>
                <div className="flex flex-1 items-center p-3.5">
                  <p className="font-bengali typography-caption font-medium text-foreground/90 leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
