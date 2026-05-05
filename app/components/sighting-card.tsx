import Image from "next/image";
import { AudioPlayer } from "./audio-player";
import { BirdFallbackIcon, MapPinIcon } from "./icons";
import { formatDate, formatLocation } from "../lib/format";
import type { Sighting } from "../lib/types";

/**
 * Renders a detailed information card for a specific bird sighting.
 * Includes photographic evidence (if available), date/time metadata,
 * field notes, and audio vocalization recordings.
 */
export function SightingCard({ sighting }: { sighting: Sighting }) {
  const headlinePhoto = sighting.photos?.[0];
  const photoUrl = headlinePhoto?.image_url;

  return (
    <article className="flex flex-col bg-paper">
      <header className="flex items-center justify-between bg-forest px-5 py-2.5 text-[11px] text-white">
        <span className="font-fraunces text-sm font-bold tracking-[0.01em]">
          {formatDate(sighting.date_spotted)}
        </span>
        <span className="inline-flex items-center gap-1.25 text-[10px] opacity-85">
          <MapPinIcon className="h-2.25 w-2.25" />
          {sighting.location_description}
        </span>
      </header>

      <div className="relative aspect-video w-full overflow-hidden bg-paper">
        {photoUrl ? (
          <Image
            src={photoUrl}
            alt={headlinePhoto?.alt_text ?? "Bird sighting photograph"}
            fill
            sizes="(min-width: 440px) 400px, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-paper text-sage">
            <BirdFallbackIcon className="h-12 w-12" />
          </div>
        )}
      </div>

      <div className="flex h-12.25 items-center justify-between px-5 text-xs leading-3.75 text-olive">
        <time dateTime={sighting.date_spotted}>
          {formatDate(sighting.date_spotted)}
          {sighting.time_spotted ? ` · ${sighting.time_spotted}` : ""}
        </time>
        <span className="inline-flex items-center gap-1.5">
          <MapPinIcon className="h-2.5 w-2.5" />
          {formatLocation(sighting)}
        </span>
      </div>

      <div className="border-t border-sage px-5 pb-4 pt-3.5">
        <div className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.06em] text-olive">
          Field Notes
        </div>
        <p className="text-xs leading-4.5 text-olive text-pretty">
          {sighting.notes}
        </p>
      </div>

      <div className="flex flex-col gap-2 px-5 pb-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-olive">
          Vocalizations
        </span>
        {sighting.audio.length === 0 ? (
          <AudioPlayer
            audioUrl={null}
            durationSeconds={null}
            vocalizationType={null}
          />
        ) : (
          sighting.audio.map((clip) => (
            <AudioPlayer
              key={clip.id}
              audioUrl={clip.audio_url}
              durationSeconds={clip.duration_seconds}
              vocalizationType={clip.vocalization_type}
            />
          ))
        )}
        {sighting.audio.length > 0 && sighting.audio[0].vocalization_type ? (
          <span className="text-[10px] leading-3.25 text-olive">
            {sighting.audio
              .map((c) => c.vocalization_type)
              .filter(Boolean)
              .join(" · ")}
          </span>
        ) : null}
      </div>
    </article>
  );
}
