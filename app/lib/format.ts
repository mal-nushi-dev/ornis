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

const RARITY_LABELS: Record<Rarity, string> = {
  common: "Common",
  uncommon: "Uncommon",
  rare: "Rare",
  very_rare: "Very Rare",
};

export function formatRarity(rarity: Rarity): string {
  return RARITY_LABELS[rarity];
}
