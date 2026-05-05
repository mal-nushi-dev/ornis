"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./icons";

/**
 * Hardcoded percentage heights to generate a static, faux-waveform visual.
 * In a fully implemented version, this could be replaced by real audio analysis data.
 */
const BAR_HEIGHTS = [
  30, 60, 80, 50, 90, 40, 70, 55, 85, 35, 65, 75, 45, 80, 50, 60,
];

/**
 * Formats a duration in seconds into a standard MM:SS string.
 * @param seconds - The total seconds to format.
 * @returns A string formatted as "M:SS" (e.g., "1:05").
 */
function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/**
 * Props for the AudioPlayer component.
 */
export type AudioPlayerProps = {
  /** The URL of the audio file to play. Null indicates no audio is available. */
  audioUrl: string | null;
  /** The total length of the audio clip in seconds. */
  durationSeconds: number | null;
  /** The type of bird sound (e.g., "Song", "Call", "Alarm Chirp"). Used for accessibility labels. */
  vocalizationType: string | null;
};

/**
 * Renders an inline audio player for bird vocalizations.
 *
 * Note: This is currently a visual prototype. It simulates playback progression
 * visually via CSS animations and a mocked timer, but does not yet load or play
 * the actual HTML5 `<audio>` from the `audioUrl`.
 */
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

  // Mock playback effect: advances the visual timer when 'isPlaying' is true.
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
          return 0; // Reset to beginning when finished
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
    "flex items-center gap-2.5 border border-sage bg-cream px-3 py-2.5 text-xs text-olive transition-colors duration-200";

  // Render the disabled "empty state" as specified in Phase 2 of SPEC.md
  if (!isAvailable) {
    return (
      <div
        className={`${baseClass} relative cursor-not-allowed opacity-50 group/audio`}
      >
        <span className="sr-only">No audio recorded for this sighting</span>
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-olive text-white"
        >
          <PlayIcon className="h-2.5 w-2.5" />
        </span>

        {/* Flat, inactive waveform */}
        <span
          aria-hidden="true"
          className="flex h-5.5 flex-1 items-center gap-0.5"
        >
          {BAR_HEIGHTS.map((_, i) => (
            <span
              key={i}
              className="flex-1 rounded-[1px] bg-olive"
              style={{ height: "30%" }}
            />
          ))}
        </span>

        <span
          aria-hidden="true"
          className="shrink-0 text-[11px] tabular-nums text-olive"
        >
          {timeLabel}
        </span>

        {/* Hover tooltip for disabled state */}
        <span
          className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap bg-forest px-2.5 py-1.5 text-[10px] leading-3.25 text-white opacity-0 transition-opacity duration-200 group-hover/audio:opacity-100"
          aria-hidden="true"
        >
          No audio recorded for this sighting
        </span>
      </div>
    );
  }

  // Render the interactive, playable state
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
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-white">
        {isPlaying ? (
          <PauseIcon className="h-2.5 w-2.5" />
        ) : (
          <PlayIcon className="h-2.5 w-2.5" />
        )}
      </span>

      {/* Animated waveform bars */}
      <span
        aria-hidden="true"
        className="flex h-5.5 flex-1 items-center gap-0.5"
      >
        {BAR_HEIGHTS.map((h, i) => (
          <span
            key={i}
            className={`flex-1 rounded-[1px] ${
              isPlaying
                ? "ornis-bar-pulse bg-gold opacity-100"
                : "bg-olive opacity-50"
            }`}
            style={{
              height: `${h}%`,
              // Stagger the CSS animation slightly for an organic visualization
              animationDelay: isPlaying ? `${(i % 5) * 0.08}s` : undefined,
            }}
          />
        ))}
      </span>

      <span className="shrink-0 text-[11px] tabular-nums text-olive">
        {timeLabel}
      </span>
    </button>
  );
}
