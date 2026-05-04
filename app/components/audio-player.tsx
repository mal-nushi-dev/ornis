"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./icons";

const BAR_HEIGHTS = [
  30, 60, 80, 50, 90, 40, 70, 55, 85, 35, 65, 75, 45, 80, 50, 60,
];

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export type AudioPlayerProps = {
  audioUrl: string | null;
  durationSeconds: number | null;
  vocalizationType: string | null;
};

export function AudioPlayer({
  audioUrl,
  durationSeconds,
  vocalizationType,
}: AudioPlayerProps) {
  const isAvailable = Boolean(audioUrl) && durationSeconds != null;
  const duration = durationSeconds ?? 0;
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      return;
    }
    intervalRef.current = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.25;
        if (next >= duration) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 250);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, duration]);

  const timeLabel = isAvailable
    ? `${formatTime(elapsed)} / ${formatTime(duration)}`
    : "— : —";

  const baseClass =
    "flex items-center gap-[10px] border border-sage bg-cream px-3 py-[10px] font-sora text-xs text-olive transition-colors duration-200";

  if (!isAvailable) {
    return (
      <div
        className={`${baseClass} relative cursor-not-allowed opacity-50 group/audio`}
        role="button"
        aria-disabled="true"
        tabIndex={0}
        title="No audio recorded for this sighting"
      >
        <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-olive text-white">
          <PlayIcon className="h-[10px] w-[10px]" />
        </span>
        <span aria-hidden="true" className="flex h-[22px] flex-1 items-center gap-[2px]">
          {BAR_HEIGHTS.map((_, i) => (
            <span
              key={i}
              className="flex-1 rounded-[1px] bg-olive opacity-50"
              style={{ height: "30%" }}
            />
          ))}
        </span>
        <span className="flex-shrink-0 font-sora text-[11px] tabular-nums text-olive">
          {timeLabel}
        </span>
        <span
          className="pointer-events-none absolute bottom-full left-1/2 mb-[6px] -translate-x-1/2 whitespace-nowrap bg-forest px-[10px] py-[6px] font-sora text-[10px] leading-[13px] text-white opacity-0 transition-opacity duration-200 group-hover/audio:opacity-100"
          role="tooltip"
        >
          No audio recorded for this sighting
        </span>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying((p) => !p)}
      aria-label={
        vocalizationType
          ? `${isPlaying ? "Pause" : "Play"} ${vocalizationType.toLowerCase()} recording`
          : isPlaying
            ? "Pause audio recording"
            : "Play audio recording"
      }
      className={`${baseClass} cursor-pointer hover:border-gold active:translate-y-px focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream`}
    >
      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-forest text-white">
        {isPlaying ? (
          <PauseIcon className="h-[10px] w-[10px]" />
        ) : (
          <PlayIcon className="h-[10px] w-[10px]" />
        )}
      </span>
      <span aria-hidden="true" className="flex h-[22px] flex-1 items-center gap-[2px]">
        {BAR_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className={`flex-1 rounded-[1px] ${
              isPlaying ? "ornis-bar-pulse bg-gold opacity-100" : "bg-olive opacity-50"
            }`}
            style={{
              height: `${h}%`,
              animationDelay: isPlaying ? `${(i % 5) * 0.08}s` : undefined,
            }}
          />
        ))}
      </span>
      <span className="flex-shrink-0 font-sora text-[11px] tabular-nums text-olive">
        {timeLabel}
      </span>
    </button>
  );
}
