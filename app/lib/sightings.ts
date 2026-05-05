import type { Bird, Sighting } from "./types";

export function getMostRecentSighting(bird: Bird): Sighting | undefined {
  return [...bird.sightings].sort((a, b) =>
    b.date_spotted.localeCompare(a.date_spotted),
  )[0];
}
