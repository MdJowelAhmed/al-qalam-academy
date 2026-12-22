"use client";

import * as React from "react";
import Image from "next/image";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VideoAsset } from "@/types/content";

interface CampusVideoPlayerProps {
  video: VideoAsset;
  className?: string;
}

/**
 * Click-to-play video facade: renders an optimized poster image initially and
 * only loads the MP4 when the visitor clicks Play, avoiding multi-megabyte
 * downloads on initial page load.
 */
export function CampusVideoPlayer({
  video,
  className,
}: CampusVideoPlayerProps) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(false);

  const startPlayback = () => {
    setHasStarted(true);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  if (!hasStarted) {
    return (
      <button
        type="button"
        onClick={startPlayback}
        aria-label={`Play video: ${video.title}`}
        className={cn(
          "group relative block aspect-[16/10] w-full overflow-hidden rounded-lg bg-secondary/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer",
          className
        )}
      >
        <Image
          src={video.poster}
          alt={video.title}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-secondary/35 transition-standard group-hover:bg-secondary/25"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elevated transition-transform duration-200 group-hover:scale-105">
            <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
          </span>
        </div>
        {video.caption && (
          <div className="absolute bottom-3 left-3 right-3">
            <span className="inline-block max-w-full truncate rounded-full bg-secondary/80 px-3.5 py-1.5 typography-caption font-medium text-secondary-foreground backdrop-blur-xs">
              {video.caption}
            </span>
          </div>
        )}
      </button>
    );
  }

  return (
    <div
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-secondary/10",
        className
      )}
    >
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        autoPlay
        loop
        playsInline
        preload="none"
        aria-label={video.title}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="size-full object-cover"
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-secondary/70 via-secondary/20 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
        {video.caption ? (
          <span className="truncate rounded-full bg-secondary/75 px-3 py-1 typography-caption font-medium text-secondary-foreground backdrop-blur-xs">
            {video.caption}
          </span>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="flex size-8 items-center justify-center rounded-full bg-secondary/80 text-secondary-foreground backdrop-blur-xs transition-standard hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="size-3.5" aria-hidden="true" />
            ) : (
              <Play className="size-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="flex size-8 items-center justify-center rounded-full bg-secondary/80 text-secondary-foreground backdrop-blur-xs transition-standard hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="size-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="size-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
