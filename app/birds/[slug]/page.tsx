import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Branding } from "../../components/branding";
import { Footer } from "../../components/footer";
import { DataList, DataRow } from "../../components/data-row";
import { ExpandSightings } from "../../components/expand-sightings";
import { BirdFallbackIcon, ChevronLeftIcon } from "../../components/icons";
import { SightingCard } from "../../components/sighting-card";
import { SightingMap } from "../../components/sighting-map";
import {
  birds,
  getBirdBySlug,
  getMostRecentSighting,
} from "../../lib/mock-data";
import { formatDate, formatFullLocation, formatRarity } from "../../lib/format";

const VISIBLE_SIGHTING_COUNT = 3;

type RouteParams = { slug: string };

export async function generateStaticParams(): Promise<RouteParams[]> {
  return birds.map((b) => ({ slug: b.slug }));
}

/**
 * Generates dynamic SEO metadata for a specific bird species.
 *
 * Note: When migrating to Supabase, this function and the page component
 * should share a cached data fetching utility to avoid duplicate database
 * reads for the same request.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const bird = getBirdBySlug(slug);
  if (!bird) return { title: "Bird not found — Ornis" };

  return {
    title: `${bird.common_name} — Ornis`,
    description: bird.description,
    openGraph: {
      title: `${bird.common_name} — Ornis`,
      description: bird.description,
      images: bird.artwork_url ? [{ url: bird.artwork_url }] : undefined,
    },
  };
}

/**
 * Renders the dedicated profile page for a bird species.
 * Includes taxonomic details, a sighting map, and historical capture logs.
 */
export default async function BirdProfilePage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const bird = getBirdBySlug(slug);
  if (!bird) notFound();

  const sightingsByDate = [...bird.sightings].sort((a, b) =>
    b.date_spotted.localeCompare(a.date_spotted),
  );
  const visible = sightingsByDate.slice(0, VISIBLE_SIGHTING_COUNT);
  const overflow = sightingsByDate.slice(VISIBLE_SIGHTING_COUNT);

  const mostRecent = getMostRecentSighting(bird);
  const firstCaptured = sightingsByDate[sightingsByDate.length - 1];
  const heroPhoto = mostRecent?.photos?.[0]?.image_url ?? bird.artwork_url;
  const regionLabel = mostRecent
    ? formatFullLocation(mostRecent)
    : "No sightings recorded";

  return (
    <main className="mx-auto flex w-full max-w-110 flex-col gap-6.25 px-5">
      <Branding />

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 self-start text-xs font-bold text-olive transition-colors duration-200 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream"
        aria-label="Back to gallery"
      >
        <ChevronLeftIcon className="h-3 w-3" />
        Back to Gallery
      </Link>

      <article className="flex flex-col gap-3">
        <div className="relative aspect-400/328 w-full overflow-hidden border border-sage bg-paper">
          {heroPhoto ? (
            <Image
              src={heroPhoto}
              alt={`Photograph of a ${bird.common_name}`}
              fill
              priority
              sizes="(min-width: 440px) 400px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sage">
              <BirdFallbackIcon className="h-16 w-16" />
            </div>
          )}
        </div>
        <p className="font-fraunces text-xs font-bold leading-3.75 text-olive">
          <em>{bird.scientific_name}</em>
        </p>
        <h2 className="font-fraunces text-5xl font-normal leading-tight text-forest md:text-[64px] md:leading-19.75">
          {bird.common_name}
        </h2>
        <p className="text-xs leading-4.5 text-olive text-pretty">
          {bird.description}
        </p>
      </article>

      <DataList>
        {firstCaptured ? (
          <DataRow
            label="First Captured"
            value={
              <time dateTime={firstCaptured.date_spotted}>
                {formatDate(firstCaptured.date_spotted)}
              </time>
            }
          />
        ) : null}
        {mostRecent ? (
          <DataRow
            label="Most Recent"
            value={
              <time dateTime={mostRecent.date_spotted}>
                {formatDate(mostRecent.date_spotted)}
              </time>
            }
          />
        ) : null}
        <DataRow label="Total Sightings" value={bird.sightings.length} />
        <DataRow label="Rarity" value={formatRarity(bird.rarity)} />
        <DataRow label="Habitat" value={bird.habitat} />
        <DataRow label="Diet" value={bird.diet} />
        <DataRow label="Fun Fact" value={bird.fun_fact} />
      </DataList>

      <section className="flex flex-col gap-3" aria-label="Sighting map">
        <h3 className="font-fraunces text-4xl font-bold leading-tight tracking-[-0.01em] text-forest">
          Sighting Map
        </h3>
        <SightingMap sightings={bird.sightings} regionLabel={regionLabel} />
      </section>

      <section className="flex flex-col gap-3" aria-label="Recent sightings">
        <h3 className="font-fraunces text-4xl font-bold leading-tight tracking-[-0.01em] text-forest">
          Sightings
        </h3>

        <div className="flex flex-col gap-2.5">
          {visible.map((sighting) => (
            <SightingCard key={sighting.id} sighting={sighting} />
          ))}
        </div>

        {overflow.length > 0 ? <ExpandSightings sightings={overflow} /> : null}
      </section>

      <Footer />
    </main>
  );
}
