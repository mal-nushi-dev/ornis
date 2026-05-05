"use client";

import { useState } from "react";
import { SightingCard } from "./sighting-card";
import type { Sighting } from "../lib/types";

/**
 * Handles progressive disclosure of historical sighting data.
 * Initially hides sightings beyond the display limit behind a toggle button
 * to maintain a clean vertical rhythm.
 *
 * Aligned with Phase 2 of SPEC.md: Progressive Disclosure.
 */
export function ExpandSightings({ sightings }: { sightings: Sighting[] }) {
  const [open, setOpen] = useState(false);
  if (sightings.length === 0) return null;

  return (
    <>
      {open ? (
        <div className="flex flex-col gap-3" id="more-sightings">
          {sightings.map((sighting, i) => (
            <div
              key={sighting.id}
              className="ornis-reveal"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <SightingCard sighting={sighting} />
            </div>
          ))}
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="more-sightings"
        className="w-full bg-forest px-5 py-3.5 text-xs font-bold uppercase tracking-[0.02em] text-white transition-all duration-200 hover:-translate-y-px hover:shadow-lg active:translate-y-0 active:scale-[0.99] active:shadow-sm focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream"
      >
        {open
          ? "Show Less"
          : `Expand More — ${sightings.length} Earlier Sighting${sightings.length === 1 ? "" : "s"}`}
      </button>
    </>
  );
}
