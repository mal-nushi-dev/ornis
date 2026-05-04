import Image from "next/image";
import Link from "next/link";
import { BirdFallbackIcon, MapPinIcon } from "./icons";
import { formatLocation } from "../lib/format";
import type { Bird, Sighting } from "../lib/types";

type BirdCardProps = {
  bird: Bird;
  sighting: Sighting;
};

export function BirdCard({ bird, sighting }: BirdCardProps) {
  const artwork = bird.artwork_url;
  return (
    <Link
      href={`/birds/${bird.slug}`}
      className="group block bg-paper transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:translate-y-0 active:scale-[0.98] active:shadow-sm focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-paper">
        {artwork ? (
          <Image
            src={artwork}
            alt={`Photograph of a ${bird.common_name}`}
            fill
            sizes="(min-width: 440px) 400px, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-paper text-sage">
            <BirdFallbackIcon className="h-12 w-12" />
          </div>
        )}
        <span className="absolute bottom-0 left-0 max-w-[80%] bg-forest px-5 py-2 font-sora text-xs font-normal text-white">
          {bird.common_name}
        </span>
      </div>
      <div className="flex h-[49px] items-center justify-between bg-paper px-5 font-sora text-xs leading-[15px] text-olive">
        <time dateTime={sighting.date_spotted}>{sighting.date_spotted}</time>
        <span className="inline-flex items-center gap-[6px]">
          <MapPinIcon className="h-[10px] w-[10px]" />
          {formatLocation(sighting)}
        </span>
      </div>
    </Link>
  );
}
