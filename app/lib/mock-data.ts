import type { Bird } from "./types";

export const birds: Bird[] = [
  {
    id: "b1",
    slug: "blue-jay",
    common_name: "Blue Jay",
    scientific_name: "Cyanocitta cristata",
    artwork_url: "/assets/blue-jay-hero.png",
    description:
      "The Blue Jay is a vibrant North American songbird known for its striking blue crest, white underparts, and intelligence. Often found in family groups, these birds are famous for their complex vocalizations and ability to mimic hawk calls. They play a vital role in their ecosystems by caching acorns, which helps facilitate the natural growth of forests.",
    diet: "Acorns, insects, berries",
    rarity: "rare",
    habitat: "Mixed forest & suburban edges",
    fun_fact: "Mimics red-tailed hawks",
    sightings: [
      {
        id: "s1",
        date_spotted: "2025-09-04",
        time_spotted: "7:42 AM",
        latitude: 35.2103,
        longitude: -80.8302,
        city: "Charlotte",
        state: "NC",
        country: "USA",
        location_description: "Freedom Park",
        notes:
          "A pair foraging on the lawn near the duck pond. One bird carried an acorn south toward the oaks. Loud territorial calls just after sunrise.",
        photos: [
          {
            id: "p1",
            image_url: "/assets/blue-jay-hero.png",
            alt_text:
              "Photograph of a Blue Jay perched on a branch at Freedom Park",
          },
        ],
        audio: [
          {
            id: "a1",
            audio_url: null,
            vocalization_type: "Song · Hawk-mimic call",
            duration_seconds: 14,
          },
          {
            id: "a2",
            audio_url: null,
            vocalization_type: "Song · Hawk-mimic call",
            duration_seconds: 8,
          },
        ],
        map_position: { x: 0.32, y: 0.58 },
      },
      {
        id: "s2",
        date_spotted: "2025-08-12",
        time_spotted: "5:18 PM",
        latitude: 35.3713,
        longitude: -80.9417,
        city: "Huntersville",
        state: "NC",
        country: "USA",
        location_description: "Latta Plantation",
        notes:
          "Single individual mobbing a red-shouldered hawk along the lake trail. Continuous alarm chirps for nearly two minutes.",
        photos: [
          {
            id: "p2",
            image_url: null,
            alt_text: "No photo available for the Latta Plantation sighting",
          },
        ],
        audio: [
          {
            id: "a3",
            audio_url: null,
            vocalization_type: "Alarm chirp",
            duration_seconds: 22,
          },
        ],
        map_position: { x: 0.56, y: 0.38 },
      },
      {
        id: "s3",
        date_spotted: "2025-05-30",
        time_spotted: "8:05 AM",
        latitude: 35.2271,
        longitude: -80.8431,
        city: "Charlotte",
        state: "NC",
        country: "USA",
        location_description: "Backyard feeder",
        notes:
          "Three jays cycling between the platform feeder and a sweetgum overhead. Cached at least four peanuts in the mulch bed.",
        photos: [
          {
            id: "p3",
            image_url: null,
            alt_text: "No photo available for the backyard feeder sighting",
          },
        ],
        audio: [],
        map_position: { x: 0.7, y: 0.65 },
      },
      {
        id: "s4",
        date_spotted: "2024-11-18",
        time_spotted: "3:21 PM",
        latitude: 35.3072,
        longitude: -80.7345,
        city: "Charlotte",
        state: "NC",
        country: "USA",
        location_description: "UNCC Botanical Gardens",
        notes:
          "Heard but not seen — three sharp calls from inside the canopy near the koi pond. Phone wasn't ready in time.",
        photos: [],
        audio: [
          {
            id: "a4",
            audio_url: null,
            vocalization_type: "Call",
            duration_seconds: 11,
          },
        ],
        map_position: { x: 0.22, y: 0.72 },
      },
      {
        id: "s5",
        date_spotted: "2024-06-17",
        time_spotted: "6:55 AM",
        latitude: 35.1099,
        longitude: -80.7691,
        city: "Charlotte",
        state: "NC",
        country: "USA",
        location_description: "McAlpine Creek",
        notes:
          "First confirmed sighting on the greenway. Drinking from a shallow puddle at the trailhead before flying off into the pines.",
        photos: [],
        audio: [
          {
            id: "a5",
            audio_url: null,
            vocalization_type: "Song",
            duration_seconds: 6,
          },
        ],
        map_position: { x: 0.48, y: 0.5 },
      },
    ],
  },
  {
    id: "b2",
    slug: "yellow-crowned-night-heron",
    common_name: "Yellow-crowned Night Heron",
    scientific_name: "Nyctanassa violacea",
    artwork_url: "/assets/yellow-crowned-night-heron.png",
    description:
      "A stocky, medium-sized heron with a slate-grey body and a distinctive black-and-white striped face crowned in pale yellow. Most active at dusk along quiet ponds and creeks where it stalks crayfish and crabs.",
    diet: "Crayfish, crabs, small fish",
    rarity: "uncommon",
    habitat: "Wooded swamps & wetland edges",
    fun_fact: "Hunts mostly at dusk",
    sightings: [
      {
        id: "s6",
        date_spotted: "2025-08-12",
        time_spotted: "7:10 PM",
        latitude: 35.2271,
        longitude: -80.8431,
        city: "Charlotte",
        state: "NC",
        country: "USA",
        location_description: "Sugar Creek wetlands",
        notes:
          "Single juvenile working the muddy bank for crayfish at last light. Held a freeze-pose for nearly a minute before striking.",
        photos: [
          {
            id: "p6",
            image_url: "/assets/yellow-crowned-night-heron.png",
            alt_text:
              "Photograph of a Yellow-crowned Night Heron at the wetlands",
          },
        ],
        audio: [],
        map_position: { x: 0.5, y: 0.5 },
      },
    ],
  },
  {
    id: "b3",
    slug: "american-crow",
    common_name: "American Crow",
    scientific_name: "Corvus brachyrhynchos",
    artwork_url:
      "https://lyloqxjfcnmjcjuioyfq.supabase.co/storage/v1/object/public/bird-images/american-crow.webp",
    description:
      "The American Crow is a bold and highly adaptable North American bird known for its sleek, all-black plumage, powerful bill, and remarkable intelligence. Often found in large communal roosts, these birds are famous for their problem-solving abilities and capacity to recognize and even remember human faces. They play a vital role in their ecosystems by scavenging carrion and dispersing seeds, acting as nature's cleanup crew across forests, farmlands, and urban landscapes alike.",
    diet: "Opportunistic omnivore",
    rarity: "common",
    habitat: "Mix of open ground for foraging & trees",
    fun_fact: "American Crows never forget a face.",
    sightings: [
      {
        id: "s7",
        date_spotted: "2025-07-28",
        time_spotted: "8:40 PM",
        latitude: 35.217092,
        longitude: -80.853528,
        city: "Charlotte",
        state: "NC",
        country: "USA",
        location_description: "My Southend apartment",
        notes: "First sighting of the crow from my balcony.",
        photos: [],
        audio: [],
        map_position: { x: 0.45, y: 0.55 },
      },
    ],
  },
];

export function getBirdBySlug(slug: string): Bird | undefined {
  return birds.find((b) => b.slug === slug);
}

export type GalleryCard = {
  bird: Bird;
  latest_sighting_at: string;
};

/** Mirrors the `gallery_summary_view` contract: one row per bird, sorted by latest sighting. */
export function getGalleryCards(): GalleryCard[] {
  return birds
    .map((bird) => ({
      bird,
      latest_sighting_at: bird.sightings.reduce(
        (latest, s) => (s.date_spotted > latest ? s.date_spotted : latest),
        bird.sightings[0]?.date_spotted ?? "",
      ),
    }))
    .sort((a, b) => b.latest_sighting_at.localeCompare(a.latest_sighting_at));
}

export function getMostRecentSighting(bird: Bird) {
  return [...bird.sightings].sort((a, b) =>
    b.date_spotted.localeCompare(a.date_spotted),
  )[0];
}
