import { describe, it, expect, vi, beforeEach } from "vitest";

const { unstableCacheMock } = vi.hoisted(() => ({
  unstableCacheMock: vi.fn(
    (fn: unknown, ..._args: unknown[]) => fn,
  ),
}));

vi.mock("next/cache", () => ({
  unstable_cache: (fn: unknown, keys?: string[], opts?: unknown) =>
    unstableCacheMock(fn, keys, opts),
}));

export { unstableCacheMock };

vi.mock("react", async () => {
  const actual = await vi.importActual<typeof import("react")>("react");
  return { ...actual, cache: (fn: unknown) => fn };
});

const mockFrom = vi.fn();
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({ from: mockFrom }),
}));

import {
  getBirdBySlug,
  getBirds,
  getAllBirdSlugs,
  transformBird,
} from "./queries";

// Sets up a mock chain: from().select().eq().single() → result
function mockChainedQuery(result: { data: unknown; error: unknown }) {
  const single = vi.fn().mockResolvedValue(result);
  const eq = vi.fn().mockReturnValue({ single });
  const select = vi.fn().mockReturnValue({ eq });
  mockFrom.mockReturnValue({ select });
  return { single, eq, select };
}

// Sets up a mock chain: from().select() → result (directly awaitable)
function mockDirectQuery(result: { data: unknown; error: unknown }) {
  const resultPromise = Promise.resolve(result);
  const select = vi.fn().mockReturnValue({
    eq: vi.fn(),
    then: resultPromise.then.bind(resultPromise),
    catch: resultPromise.catch.bind(resultPromise),
    finally: resultPromise.finally.bind(resultPromise),
  });
  mockFrom.mockReturnValue({ select });
  return { select };
}

const minimalRawSighting = {
  id: "s1",
  date_spotted: "2025-01-01T00:00:00Z",
  latitude: 0,
  longitude: 0,
  city: "City",
  state: "ST",
  country: "USA",
  location_description: null,
  notes: null,
  sighting_photos: [],
  sighting_audio: [],
};

describe("transformBird", () => {
  it("sorts sightings by date descending", () => {
    const raw = {
      id: "b1",
      slug: "test",
      common_name: "Test",
      scientific_name: "Testus testus",
      artwork_url: null,
      description: null,
      diet: null,
      rarity: "common" as const,
      habitat: null,
      fun_fact: null,
      sightings: [
        {
          ...minimalRawSighting,
          id: "old",
          date_spotted: "2024-01-01T00:00:00Z",
        },
        {
          ...minimalRawSighting,
          id: "new",
          date_spotted: "2025-06-15T00:00:00Z",
        },
      ],
    };

    const bird = transformBird(raw);

    expect(bird.sightings[0].id).toBe("new");
    expect(bird.sightings[1].id).toBe("old");

    // Verify map_position projection
    expect(bird.sightings[0].map_position).toBeDefined();
    expect(bird.sightings[0].map_position?.x).toBeGreaterThanOrEqual(0);
    expect(bird.sightings[0].map_position?.x).toBeLessThanOrEqual(1);
  });

  it("maps nullable rarity to null", () => {
    const raw = {
      id: "b1",
      slug: "test",
      common_name: "Test",
      scientific_name: "Testus testus",
      artwork_url: null,
      description: null,
      diet: null,
      rarity: null,
      habitat: null,
      fun_fact: null,
      sightings: [],
    };

    const bird = transformBird(raw);
    expect(bird.rarity).toBeNull();
  });

  it("trims alt_text null to empty string", () => {
    const raw = {
      id: "b1",
      slug: "test",
      common_name: "Test",
      scientific_name: "Testus testus",
      artwork_url: null,
      description: null,
      diet: null,
      rarity: "common" as const,
      habitat: null,
      fun_fact: null,
      sightings: [
        {
          ...minimalRawSighting,
          sighting_photos: [
            {
              id: "p1",
              image_url: "https://example.com/photo.jpg",
              alt_text: null,
              caption: null,
            },
          ],
        },
      ],
    };

    const bird = transformBird(raw);
    expect(bird.sightings[0].photos[0].alt_text).toBe("");
  });
});

describe("getBirdBySlug", () => {
  beforeEach(() => {
    mockFrom.mockReset();
    unstableCacheMock.mockClear();
  });

  it("returns null when no bird matches the slug", async () => {
    mockChainedQuery({
      data: null,
      error: { code: "PGRST116", message: "No rows" },
    });
    const result = await getBirdBySlug("nonexistent");
    expect(result).toBeNull();
  });

  it("throws on unexpected database error", async () => {
    mockChainedQuery({
      data: null,
      error: { code: "42501", message: "Permission denied" },
    });
    await expect(getBirdBySlug("any-slug")).rejects.toBeDefined();
  });

  it("returns a transformed Bird for a matching slug", async () => {
    const rawBird = {
      id: "bird-uuid",
      slug: "american-crow",
      common_name: "American Crow",
      scientific_name: "Corvus brachyrhynchos",
      artwork_url: "https://example.com/crow.webp",
      description: "A crow.",
      diet: "Omnivore",
      rarity: "common",
      habitat: "Forests",
      fun_fact: "Never forgets a face",
      sightings: [
        {
          id: "sight-uuid",
          date_spotted: "2025-07-29T01:40:00+00:00",
          latitude: 35.217092,
          longitude: -80.853528,
          city: "Charlotte",
          state: "NC",
          country: "USA",
          location_description: "My Southend apartment",
          notes: "First sighting",
          sighting_photos: [],
          sighting_audio: [
            {
              id: "audio-uuid",
              audio_url: "https://example.com/audio.webm",
              vocalization_type: "Call",
              duration_seconds: 14,
            },
          ],
        },
      ],
    };

    mockChainedQuery({ data: rawBird, error: null });

    const slug = "american-crow";
    const result = await getBirdBySlug(slug);

    expect(result).not.toBeNull();
    expect(result?.slug).toBe(slug);

    // Verify unstable_cache was called with the slug in keyParts
    const lastCall = unstableCacheMock.mock.calls.find(
      (call) => Array.isArray(call[1]) && call[1].includes("bird-by-slug"),
    );
    expect(lastCall).toBeDefined();
    expect(lastCall?.[1]).toContain(slug);
  });
});

describe("getBirds", () => {
  beforeEach(() => {
    mockFrom.mockReset();
  });

  it("returns birds sorted by most-recent sighting descending", async () => {
    const rawBirds = [
      {
        id: "b1",
        slug: "older-bird",
        common_name: "Older Bird",
        scientific_name: "Oldus birdus",
        artwork_url: null,
        description: null,
        diet: null,
        rarity: "common",
        habitat: null,
        fun_fact: null,
        sightings: [
          { ...minimalRawSighting, date_spotted: "2024-01-01T00:00:00Z" },
        ],
      },
      {
        id: "b2",
        slug: "newer-bird",
        common_name: "Newer Bird",
        scientific_name: "Newus birdus",
        artwork_url: null,
        description: null,
        diet: null,
        rarity: "uncommon",
        habitat: null,
        fun_fact: null,
        sightings: [
          { ...minimalRawSighting, date_spotted: "2025-09-04T00:00:00Z" },
        ],
      },
    ];

    mockDirectQuery({ data: rawBirds, error: null });

    const result = await getBirds();

    expect(result[0].slug).toBe("newer-bird");
    expect(result[1].slug).toBe("older-bird");
  });

  it("places birds with no sightings at the end", async () => {
    const rawBirds = [
      {
        id: "b1",
        slug: "with-sighting",
        common_name: "With Sighting",
        scientific_name: "Withus sightingus",
        artwork_url: null,
        description: null,
        diet: null,
        rarity: "common",
        habitat: null,
        fun_fact: null,
        sightings: [
          { ...minimalRawSighting, date_spotted: "2025-01-01T00:00:00Z" },
        ],
      },
      {
        id: "b2",
        slug: "no-sightings",
        common_name: "No Sightings",
        scientific_name: "Emptus birdus",
        artwork_url: null,
        description: null,
        diet: null,
        rarity: "common",
        habitat: null,
        fun_fact: null,
        sightings: [],
      },
    ];

    mockDirectQuery({ data: rawBirds, error: null });

    const result = await getBirds();

    expect(result[0].slug).toBe("with-sighting");
    expect(result[1].slug).toBe("no-sightings");
  });

  it("throws on database error", async () => {
    mockDirectQuery({
      data: null,
      error: { code: "500", message: "Server error" },
    });
    await expect(getBirds()).rejects.toBeDefined();
  });
});

describe("getAllBirdSlugs", () => {
  beforeEach(() => {
    mockFrom.mockReset();
  });

  it("returns an array of slug strings", async () => {
    mockDirectQuery({
      data: [{ slug: "american-crow" }, { slug: "blue-jay" }],
      error: null,
    });
    const result = await getAllBirdSlugs();
    expect(result).toEqual(["american-crow", "blue-jay"]);
  });

  it("returns an empty array when no birds exist", async () => {
    mockDirectQuery({ data: [], error: null });
    const result = await getAllBirdSlugs();
    expect(result).toEqual([]);
  });

  it("throws on database error", async () => {
    mockDirectQuery({
      data: null,
      error: { code: "500", message: "Server error" },
    });
    await expect(getAllBirdSlugs()).rejects.toBeDefined();
  });
});
