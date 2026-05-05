export type Rarity = "common" | "uncommon" | "rare" | "very_rare";

export type SightingAudio = {
  id: string;
  audio_url: string;
  vocalization_type: string | null;
  duration_seconds: number | null;
};

export type SightingPhoto = {
  id: string;
  image_url: string;
  alt_text: string;
  caption?: string;
};

export type Sighting = {
  id: string;
  date_spotted: string;
  time_spotted?: string;
  latitude: number;
  longitude: number;
  city: string;
  state: string;
  country: string;
  location_description: string | null;
  notes: string | null;
  photos: SightingPhoto[];
  audio: SightingAudio[];
  /** Relative position on the stylized profile map, 0–1 in each axis. */
  map_position?: { x: number; y: number };
};

export type Bird = {
  id: string;
  slug: string;
  common_name: string;
  scientific_name: string;
  artwork_url: string | null;
  description: string | null;
  diet: string | null;
  rarity: Rarity | null;
  habitat: string | null;
  fun_fact: string | null;
  sightings: Sighting[];
};
