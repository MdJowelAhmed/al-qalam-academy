"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Expand,
  Laptop,
  MessageCircle,
} from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { animationEasings, viewportConfig } from "@/config/animation.config";
import { buildWhatsAppUrl, cn } from "@/lib/utils";
import type { CourseModeOption, ImageAsset } from "@/types/content";

interface CourseModesSectionProps {
  modes: CourseModeOption[];
  whatsappNumber: string;
}

function CourseModeCard({
  course,
  whatsappNumber,
  onZoomImage,
}: {
  course: CourseModeOption;
  whatsappNumber: string;
  onZoomImage: (img: ImageAsset, title: string) => void;
}) {
  const [activeImgIndex, setActiveImgIndex] = React.useState(0);
  const currentImg = course.images[activeImgIndex] ?? course.images[0];

  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    `Assalamu Alaikum, I would like to know more about the ${
      course.mode === "offline" ? "Offline Campus Course" : "Online Live Course"
    } at Al Qalam English Academy.`
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportConfig}
      transition={{ duration: 0.5, ease: animationEasings.standard }}
      className={cn(
        "h-full",
        course.isPreferred ? "lg:col-span-7" : "lg:col-span-5"
      )}
    >
      <Card
        className={cn(
          "flex h-full flex-col overflow-hidden transition-standard",
          course.isPreferred
            ? "border-2 border-primary/50 bg-card shadow-elevated ring-1 ring-primary/15"
            : "border-border bg-card shadow-card hover:border-secondary/40"
        )}
      >
        {/* Top Accent Strip */}
        <div
          className={cn(
            "h-1.5 w-full",
            course.isPreferred
              ? "bg-gradient-to-r from-primary via-accent to-primary"
              : "bg-secondary"
          )}
        />

        <CardContent className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
          {/* Header Badges & Title */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge
                variant={course.isPreferred ? "accent" : "secondary"}
                className="font-bengali"
              >
                {course.isPreferred ? (
                  <Award className="size-3.5" aria-hidden="true" />
                ) : (
                  <Laptop className="size-3.5" aria-hidden="true" />
                )}
                {course.badgeBn}
              </Badge>

              <span className="inline-flex items-center gap-1.5 typography-caption font-medium text-muted-foreground">
                {course.mode === "offline" ? (
                  <Building2 className="size-3.5 text-primary" />
                ) : (
                  <Laptop className="size-3.5 text-secondary" />
                )}
                {course.images.length} photos
              </span>
            </div>

            <h3 className="font-bengali text-2xl font-bold text-foreground">
              {course.titleBn}
            </h3>
            <p className="font-bengali typography-small font-medium text-primary">
              {course.subtitleBn}
            </p>
          </div>

          {/* Interactive Photo Showcase + Thumbnails */}
          {currentImg && (
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onZoomImage(currentImg, course.titleBn)}
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-muted cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Image
                  src={currentImg.src}
                  alt={currentImg.alt}
                  fill
                  sizes={
                    course.isPreferred
                      ? "(max-width: 1024px) 100vw, 55vw"
                      : "(max-width: 1024px) 100vw, 40vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm opacity-0 transition-standard group-hover:opacity-100">
                  <Expand className="size-4" aria-hidden="true" />
                </span>
              </button>

              {/* Clickable Thumbnail Strip */}
              <div
                className={cn(
                  "grid gap-2",
                  course.images.length >= 6 ? "grid-cols-6" : "grid-cols-4"
                )}
              >
                {course.images.map((img, idx) => {
                  const isActive = idx === activeImgIndex;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImgIndex(idx)}
                      aria-label={`View photo ${idx + 1} of ${course.titleBn}`}
                      className={cn(
                        "relative aspect-[4/3] overflow-hidden rounded-md border-2 transition-standard cursor-pointer",
                        isActive
                          ? "border-primary ring-2 ring-primary/25"
                          : "border-transparent opacity-70 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="110px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Description */}
          <p className="font-bengali typography-small text-muted-foreground leading-relaxed">
            {course.descriptionBn}
          </p>

          {/* Key Benefits */}
          <ul className="flex-1 space-y-2">
            {course.highlightsBn.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 font-bengali typography-small text-foreground/90"
              >
                <CheckCircle2
                  className={cn(
                    "mt-0.5 size-4 shrink-0",
                    course.isPreferred ? "text-primary" : "text-secondary"
                  )}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2.5 border-t border-border/70 pt-4">
            <Button
              asChild
              variant={course.isPreferred ? "default" : "secondary"}
              className="flex-1 font-bengali"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                {course.ctaLabelBn}
              </a>
            </Button>
            <Button asChild variant="outline" className="font-bengali">
              <Link
                href={`/contact?academy=english-academy&mode=${course.mode}`}
              >
                বিস্তারিত
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function CourseModesSection({
  modes,
  whatsappNumber,
}: CourseModesSectionProps) {
  const [lightbox, setLightbox] = React.useState<{
    image: ImageAsset;
    title: string;
  } | null>(null);

  if (modes.length === 0) return null;

  return (
    <SectionWrapper surface="default">
      <SectionHeading
        eyebrow="Offline & Online Tracks"
        title="আমাদের কোর্স মাধ্যম: অফলাইন ও অনলাইন"
        titleBn="সর্বোচ্চ ফলাফলের জন্য অফলাইন ক্যাম্পাস ব্যাচ আমাদের প্রথম পছন্দ"
        description="আপনার সুবিধা অনুযায়ী অফলাইন অথবা অনলাইন ব্যাচে যুক্ত হতে পারবেন। তবে সরাসরি স্পোকেন প্র্যাকটিস ও দ্রুত জড়তা কাটানোর জন্য আমরা অফলাইন কোর্সকেই সবচেয়ে বেশি প্রাধান্য দিই।"
        align="center"
      />

      <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
        {modes.map((course) => (
          <CourseModeCard
            key={course.id}
            course={course}
            whatsappNumber={whatsappNumber}
            onZoomImage={(image, title) => setLightbox({ image, title })}
          />
        ))}
      </div>

      {/* Lightbox Dialog for Full-Size Course Photos */}
      <Dialog
        open={Boolean(lightbox)}
        onOpenChange={(open) => {
          if (!open) setLightbox(null);
        }}
      >
        <DialogContent className="max-w-3xl overflow-hidden p-0">
          {lightbox && (
            <>
              <div className="relative aspect-[16/10] w-full bg-muted">
                <Image
                  src={lightbox.image.src}
                  alt={lightbox.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-contain bg-secondary/5"
                />
              </div>
              <DialogHeader className="p-5 pt-3">
                <DialogTitle className="font-bengali text-lg">
                  {lightbox.title}
                </DialogTitle>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </SectionWrapper>
  );
}
