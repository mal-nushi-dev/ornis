import type { Rarity } from "./types";

export function formatDate(iso: string): string {
  const date = new Date(iso + "T00:00:00");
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

export function formatRarity(rarity: Rarity): string {
  return RARITY_LABELS[rarity];
}
