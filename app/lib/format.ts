import type { Rarity } from "./types";

export function formatDate(iso: string): string {
  // Date-only strings (YYYY-MM-DD) need a local noon anchor to avoid timezone
  // offset flipping the display date; full ISO timestamps are parsed as-is.
  const normalized = iso.length <= 10 ? `${iso}T12:00:00` : iso;
  const date = new Date(normalized);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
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
