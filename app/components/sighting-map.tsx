import type { Sighting } from "../lib/types";

type SightingMapProps = {
  sightings: Sighting[];
  regionLabel?: string;
};

/**
 * Renders a stylized printed-atlas map visualization.
 * 
 * Note: This is currently a visual placeholder utilizing custom SVGs to mimic 
 * a naturalist's journal. Per Phase 4 of SPEC.md, the production version 
 * will integrate Mapbox tiles via react-map-gl on the dedicated profile route.
 */
export function SightingMap({ sightings, regionLabel }: SightingMapProps) {
  const positioned = sightings.filter((s) => s.map_position);
  const center = sightings[0];

  return (
    <>
      <div
        className="relative aspect-400/280 w-full overflow-hidden border border-sage bg-[#EFEAD8]"
        role="img"
        aria-label={
          regionLabel
            ? `Stylized map showing ${sightings.length} sighting locations around ${regionLabel}`
            : `Stylized map showing ${sightings.length} sighting locations`
        }
      >
        <svg
          className="absolute inset-0 block h-full w-full"
          viewBox="0 0 400 280"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="ornis-grid"
              width={40}
              height={40}
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#CDD2C9"
                strokeWidth={0.5}
                opacity={0.5}
              />
            </pattern>
          </defs>
          <rect width={400} height={280} fill="#EFEAD8" />
          <rect width={400} height={280} fill="url(#ornis-grid)" />

          <path
            d="M -10 60 C 80 80, 140 40, 220 90 S 340 130, 420 110"
            fill="none"
            stroke="#CDD2C9"
            strokeWidth={6}
            opacity={0.7}
          />
          <path
            d="M -10 60 C 80 80, 140 40, 220 90 S 340 130, 420 110"
            fill="none"
            stroke="#B8A678"
            strokeWidth={0.5}
            opacity={0.6}
            strokeDasharray="2 3"
          />

          <path
            d="M 0 200 L 400 180"
            stroke="#CDD2C9"
            strokeWidth={1.5}
            opacity={0.7}
          />
          <path
            d="M 60 0 L 80 280"
            stroke="#CDD2C9"
            strokeWidth={1.5}
            opacity={0.7}
          />
          <path
            d="M 280 0 L 270 280"
            stroke="#CDD2C9"
            strokeWidth={1.5}
            opacity={0.7}
          />
          <path
            d="M 0 130 L 400 145"
            stroke="#CDD2C9"
            strokeWidth={1}
            opacity={0.5}
          />

          <path
            d="M 30 120 L 110 110 L 130 175 L 50 190 Z"
            fill="#DDE3D2"
            opacity={0.7}
          />
          <path
            d="M 200 30 L 270 25 L 290 80 L 210 95 Z"
            fill="#DDE3D2"
            opacity={0.7}
          />
          <path
            d="M 310 200 L 380 195 L 385 250 L 320 255 Z"
            fill="#DDE3D2"
            opacity={0.7}
          />

          <g transform="translate(360, 240)">
            <circle
              r={14}
              fill="none"
              stroke="#6A715E"
              strokeWidth={0.6}
              opacity={0.6}
            />
            <path
              d="M 0 -10 L 2 0 L 0 10 L -2 0 Z"
              fill="#6A715E"
              opacity={0.8}
            />
            <text
              x={0}
              y={-16}
              textAnchor="middle"
              fontSize={7}
              fill="#6A715E"
            >
              N
            </text>
          </g>
          <g transform="translate(20, 255)">
            <line
              x1={0}
              y1={0}
              x2={40}
              y2={0}
              stroke="#6A715E"
              strokeWidth={0.8}
            />
            <line
              x1={0}
              y1={-2}
              x2={0}
              y2={2}
              stroke="#6A715E"
              strokeWidth={0.8}
            />
            <line
              x1={40}
              y1={-2}
              x2={40}
              y2={2}
              stroke="#6A715E"
              strokeWidth={0.8}
            />
            <text
              x={44}
              y={3}
              fontSize={7}
              fill="#6A715E"
            >
              1 mi
            </text>
          </g>
          {regionLabel ? (
            <text
              x={200}
              y={20}
              textAnchor="middle"
              className="font-fraunces italic"
              fontSize={10}
              fill="#6A715E"
              opacity={0.7}
            >
              {regionLabel}
            </text>
          ) : null}
        </svg>

        {positioned.map((s) => (
          <div
            key={s.id}
            aria-hidden="true"
            className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${(s.map_position?.x ?? 0.5) * 100}%`,
              top: `${(s.map_position?.y ?? 0.5) * 100}%`,
            }}
          >
            <span className="absolute inset-0 rounded-full border border-gold opacity-40" />
            <span className="mx-auto mt-0.75 block h-2 w-2 rounded-full border-[1.5px] border-forest bg-gold" />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] leading-3.25 text-olive">
        <span className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full border-[1.5px] border-forest bg-gold"
          />
          {sightings.length} sighting{sightings.length === 1 ? "" : "s"} plotted
        </span>
        {center ? (
          <span>
            {center.latitude.toFixed(4)}° N,{" "}
            {Math.abs(center.longitude).toFixed(4)}° W
          </span>
        ) : null}
      </div>
    </>
  );
}
