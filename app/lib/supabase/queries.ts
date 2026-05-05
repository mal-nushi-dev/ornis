import { cache } from "react";
import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import type { Bird, Sighting, SightingPhoto, SightingAudio } from "../types";

const BIRD_SELECT = [
  "id, slug, common_name, scientific_name, artwork_url, description,",
  "diet, rarity, habitat, fun_fact,",
  "sightings (",
  "  id, date_spotted, latitude, longitude,",
  "  city, state, country, location_description, notes,",
  "  sighting_photos ( id, image_url, alt_text, caption ),",
  "  sighting_audio ( id, audio_url, vocalization_type, duration_seconds )",
  ")",
].join("\n");

type RawPhoto = {
  id: string;
  image_url: string;
  alt_text: string | null;
  caption: string | null;
};

type RawAudio = {
  id: string;
  audio_url: string;
  vocalization_type: string | null;
  duration_seconds: number | null;
};

type RawSighting = {
  id: string;
  date_spotted: string;
  latitude: number;
  longitude: number;
  city: string;
  state: string;
  country: string;
  location_description: string | null;
  notes: string | null;
  sighting_photos: RawPhoto[];
  sighting_audio: RawAudio[];
};

type RawBird = {
  id: string;
  slug: string;
  common_name: string;
  scientific_name: string;
  artwork_url: string | null;
  description: string | null;
  diet: string | null;
  rarity: "common" | "uncommon" | "rare" | "very_rare" | null;
  habitat: string | null;
  fun_fact: string | null;
  sightings: RawSighting[];
};

function transformPhoto(raw: RawPhoto): SightingPhoto {
  return {
    id: raw.id,
    image_url: raw.image_url,
    alt_text: raw.alt_text ?? "",
    caption: raw.caption ?? undefined,
  };
}

function transformAudio(raw: RawAudio): SightingAudio {
  return {
    id: raw.id,
    audio_url: raw.audio_url,
    vocalization_type: raw.vocalization_type,
    duration_seconds: raw.duration_seconds,
  };
}

function transformSighting(raw: RawSighting): Sighting {
  // Simple linear projection for the stylized map placeholder (Phase 1-3).
  // Charlotte bounding box: Lat [35.1, 35.4], Long [-81.0, -80.7]
  const x = (raw.longitude - -81.0) / 0.3;
  const y = (35.4 - raw.latitude) / 0.3;

  return {
    id: raw.id,
    date_spotted: raw.date_spotted,
    latitude: raw.latitude,
    longitude: raw.longitude,
    city: raw.city,
    state: raw.state,
    country: raw.country,
    location_description: raw.location_description,
    notes: raw.notes,
    photos: raw.sighting_photos.map(transformPhoto),
    audio: raw.sighting_audio.map(transformAudio),
    map_position: {
      x: Math.max(0, Math.min(1, x)),
      y: Math.max(0, Math.min(1, y)),
    },
  };
}

export function transformBird(raw: RawBird): Bird {
  const sightings = raw.sightings
    .map(transformSighting)
    .sort((a, b) => b.date_spotted.localeCompare(a.date_spotted));

  return {
    id: raw.id,
    slug: raw.slug,
    common_name: raw.common_name,
    scientific_name: raw.scientific_name,
    artwork_url: raw.artwork_url,
    description: raw.description,
    diet: raw.diet,
    rarity: raw.rarity,
    habitat: raw.habitat,
    fun_fact: raw.fun_fact,
    sightings,
  };
}

let _supabase: ReturnType<typeof createClient<Database>> | null = null;

function getClient() {
  if (!_supabase) {
    _supabase = createClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
  }
  return _supabase;
}

// --- All birds (gallery feed) ---

const _fetchBirds = unstable_cache(
  async () => {
    const supabase = getClient();
    const { data, error } = await supabase.from("birds").select(BIRD_SELECT);

    if (error) {
      console.error("[ornis:getBirds]", error);
      throw error;
    }
    return (data ?? []) as unknown as RawBird[];
  },
  ["birds"],
  { revalidate: 60, tags: ["birds"] },
);

export const getBirds = cache(async (): Promise<Bird[]> => {
  const data = await _fetchBirds();
  return data.map(transformBird).sort((a, b) => {
    const latestA = a.sightings[0]?.date_spotted ?? "";
    const latestB = b.sightings[0]?.date_spotted ?? "";
    return latestB.localeCompare(latestA);
  });
});

// --- Single bird by slug ---

const _fetchBirdBySlug = (slug: string) =>
  unstable_cache(
    async () => {
      const supabase = getClient();
      const { data, error } = await supabase
        .from("birds")
        .select(BIRD_SELECT)
        .eq("slug", slug)
        .single();

      if (error) {
        if (error.code === "PGRST116") return null;
        console.error("[ornis:getBirdBySlug]", error);
        throw error;
      }
      return data as unknown as RawBird;
    },
    ["bird-by-slug", slug],
    { revalidate: 60, tags: ["birds"] },
  )();

export const getBirdBySlug = cache(
  async (slug: string): Promise<Bird | null> => {
    const data = await _fetchBirdBySlug(slug);
    if (!data) return null;
    return transformBird(data);
  },
);

// --- All slugs (generateStaticParams) ---

export const getAllBirdSlugs = cache(async (): Promise<string[]> => {
  const supabase = getClient();
  const { data, error } = await supabase.from("birds").select("slug");

  if (error) {
    console.error("[ornis:getAllBirdSlugs]", error);
    throw error;
  }
  return (data ?? []).map((b) => b.slug);
});
