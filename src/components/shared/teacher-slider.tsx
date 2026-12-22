"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TeacherCard } from "@/components/shared/teacher-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Teacher } from "@/types/content";

interface TeacherSliderProps {
  teachers: Teacher[];
}

const AUTO_SLIDE_INTERVAL_MS = 2800;

export function TeacherSlider({ teachers }: TeacherSliderProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const directionRef = React.useRef<1 | -1>(1);
  const [isPaused, setIsPaused] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const scrollByCard = React.useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 340;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (maxScroll <= 4) return;

    const target = el.scrollLeft + dir * step;
    if (dir === 1 && el.scrollLeft >= maxScroll - 12) {
      directionRef.current = -1;
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (dir === -1 && el.scrollLeft <= 12) {
      directionRef.current = 1;
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      el.scrollTo({
        left: Math.max(0, Math.min(maxScroll, target)),
        behavior: "smooth",
      });
    }
  }, []);

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    if (!child) return;
    el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
    setActiveIndex(index);
  };

  // Sync active dot while user scrolls/swipes
  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : 340;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(teachers.length - 1, Math.max(0, idx)));
  };

  // Gentle bidirectional auto-slide (pauses on hover/focus)
  React.useEffect(() => {
    if (isPaused || teachers.length <= 1) return;
    const timer = window.setInterval(() => {
      scrollByCard(directionRef.current);
    }, AUTO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, teachers.length, scrollByCard]);

  if (teachers.length === 0) return null;

  return (
    <div
      className="space-y-5"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Top Controls Row */}
      <div className="flex items-center justify-end gap-2">
        <Button
          type="button"
          size="icon"
          variant="outline"
          onClick={() => {
            directionRef.current = -1;
            scrollByCard(-1);
          }}
          aria-label="Slide teachers left to right"
        >
          <ChevronLeft className="size-4" />
        </Button>
        <Button
          type="button"
          size="icon"
          variant="outline"
          onClick={() => {
            directionRef.current = 1;
            scrollByCard(1);
          }}
          aria-label="Slide teachers right to left"
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      {/* Smooth Horizontal Snap Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-6 overflow-x-auto pb-2 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            className="w-[82%] shrink-0 snap-start sm:w-[44%] lg:w-[27.2%]"
          >
            <TeacherCard teacher={teacher} />
          </div>
        ))}
      </div>

      {/* Interactive Dot Indicators */}
      <div className="flex items-center justify-center gap-2 pt-1">
        {teachers.map((teacher, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={teacher.id}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`View ${teacher.name}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300 cursor-pointer",
                isActive
                  ? "w-7 bg-primary"
                  : "w-2 bg-border hover:bg-primary/45"
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
