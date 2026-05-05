import type { Rarity } from "./types";

export function formatDate(iso: string): string {
  // Date-only strings (YYYY-MM-DD) need a local noon anchor to avoid timezone
  // offset flipping the display date; full ISO timestamps are parsed as-is.
  const normalized = iso.length <= 10 ? `${iso}T12:00:00` : iso;
  const date = new Date(normalized);

  // We force America/New_York (Eastern Time) because Ornis is a local portfolio
  // centered on Charlotte, NC. This ensures sightings like "July 28, 8:40 PM"
  // (which is July 29 UTC) render consistently as "July 28" across all environments.
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/New_York",
  });
}

export function formatLocation(sighting: {
  city: string;
  state: string;
}): string {
  return `${sighting.city}, ${sighting.state}`;
}

/**
 * Formats a location with the state name expanded (e.g., "NC" -> "North Carolina").
 * Useful for map region labels and formal headers.
 */
export function formatFullLocation(sighting: {
  city: string;
  state: string;
}): string {
  const stateLabel =
    sighting.state === "NC" ? "North Carolina" : sighting.state;
  return `${sighting.city}, ${stateLabel}`;
}

const RARITY_LABELS: Record<Rarity, string> = {
  common: "Common",
  uncommon: "Uncommon",
  rare: "Rare",
  very_rare: "Very Rare",
};

export function formatRarity(rarity: Rarity | null): string {
  if (!rarity) return "—";
  return RARITY_LABELS[rarity];
}
