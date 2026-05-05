import Image from "next/image";
import Link from "next/link";
import { BirdFallbackIcon, MapPinIcon } from "./icons";
import { formatDate, formatLocation } from "../lib/format";
import type { Bird, Sighting } from "../lib/types";

/**
 * Props for the BirdCard component.
 */
type BirdCardProps = {
  /** The bird species data to display. */
  bird: Bird;
  /**
   * The specific sighting to highlight in the card footer (typically the most recent).
   * If omitted, the card falls back to an empty state.
   */
  sighting?: Sighting;
  /**
   * Whether to eagerly load the card's image.
   * Set to true for cards appearing "above the fold" to improve LCP performance.
   */
  priority?: boolean;
};

/**
 * Renders a styled gallery feed card for a bird species.
 *
 * Functions as a large hit-target link to the dedicated bird profile page.
 * Applies strict height constraints and text truncation to maintain the
 * "Vintage Field Guide" alignment even with variable data lengths.
 */
export function BirdCard({ bird, sighting, priority = false }: BirdCardProps) {
  const artwork = bird.artwork_url;
  const dateLabel = sighting
    ? formatDate(sighting.date_spotted)
    : "No sightings";
  const locationLabel = sighting
    ? formatLocation(sighting)
    : "Unknown location";

  return (
    <Link
      href={`/birds/${bird.slug}`}
      className="group block bg-paper transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:scale-[0.98] active:shadow-sm focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream"
      aria-label={`View details for ${bird.common_name}`}
    >
      {/* Hide inner contents from screen readers to prevent disjointed announcements. The Link's aria-label provides the complete context. */}
      <div
        aria-hidden="true"
        className="relative aspect-video w-full overflow-hidden bg-paper"
      >
        {artwork ? (
          <Image
            src={artwork}
            alt={`Photograph of a ${bird.common_name}`}
            fill
            sizes="(min-width: 440px) 400px, 100vw"
            className="object-cover"
            priority={priority}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-paper text-sage">
            <BirdFallbackIcon className="h-12 w-12" />
          </div>
        )}
        <div className="absolute bottom-0 left-0 max-w-[80%] bg-forest px-5 py-2">
          <div className="text-xs font-normal text-white">
            {bird.common_name}
          </div>
          <div className="font-fraunces text-[10px] font-bold italic text-white/80">
            {bird.scientific_name}
          </div>
        </div>
      </div>

      {/* Footer: Fixed height (49px) with truncated location to prevent wrapping and layout shift */}
      <div
        aria-hidden="true"
        className="flex h-12.25 items-center justify-between gap-4 bg-paper px-5 text-xs leading-3.75 text-olive"
      >
        <div className="shrink-0">
          {sighting ? (
            <time dateTime={sighting.date_spotted}>{dateLabel}</time>
          ) : (
            <span>{dateLabel}</span>
          )}
        </div>
        <span className="inline-flex min-w-0 items-center gap-1.5">
          {sighting && <MapPinIcon className="h-2.5 w-2.5 shrink-0" />}
          <span className="truncate">{locationLabel}</span>
        </span>
      </div>
    </Link>
  );
}
