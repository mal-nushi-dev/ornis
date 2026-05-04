import Image from "next/image";
import { AudioPlayer } from "./audio-player";
import { BirdFallbackIcon, MapPinIcon } from "./icons";
import { formatDate, formatLocation } from "../lib/format";
import type { Sighting } from "../lib/types";

export function SightingCard({ sighting }: { sighting: Sighting }) {
  const headlinePhoto = sighting.photos[0];
  const photoUrl = headlinePhoto?.image_url;

  return (
    <article className="flex flex-col bg-paper">
      <header className="flex items-center justify-between bg-forest px-5 py-[10px] font-sora text-[11px] text-white">
        <span className="font-fraunces text-sm font-bold tracking-[0.01em]">
          {formatDate(sighting.date_spotted)}
        </span>
        <span className="inline-flex items-center gap-[5px] text-[10px] opacity-85">
          <MapPinIcon className="h-[9px] w-[9px]" />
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

      <div className="flex h-[49px] items-center justify-between px-5 font-sora text-xs leading-[15px] text-olive">
        <time dateTime={sighting.date_spotted}>
          {sighting.date_spotted}
          {sighting.time_spotted ? ` · ${sighting.time_spotted}` : ""}
        </time>
        <span className="inline-flex items-center gap-[6px]">
          <MapPinIcon className="h-[10px] w-[10px]" />
          {formatLocation(sighting)}
        </span>
      </div>

      <div className="border-t border-sage px-5 pb-4 pt-[14px]">
        <div className="mb-[6px] font-sora text-[10px] font-bold uppercase tracking-[0.06em] text-olive">
          Field Notes
        </div>
        <p className="font-sora text-xs leading-[18px] text-olive [text-wrap:pretty]">
          {sighting.notes}
        </p>
      </div>

      <div className="flex flex-col gap-2 px-5 pb-4">
        <span className="font-sora text-[11px] font-bold uppercase tracking-[0.05em] text-olive">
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
          <span className="font-sora text-[10px] leading-[13px] text-olive">
            {sighting.audio.map((c) => c.vocalization_type).filter(Boolean).join(" · ")}
          </span>
        ) : null}
      </div>
    </article>
  );
}
