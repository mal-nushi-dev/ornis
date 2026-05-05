import Image from "next/image";
import { Branding } from "./components/branding";
import { Footer } from "./components/footer";
import { BirdCard } from "./components/bird-card";
import { DataList, DataRow } from "./components/data-row";
import { BirdFallbackIcon } from "./components/icons";
import { getBirds } from "./lib/supabase/queries";
import { getMostRecentSighting } from "./lib/sightings";
import { formatDate, formatLocation, formatRarity } from "./lib/format";

export default async function Home() {
  const birds = await getBirds();
  const featured = birds[0];

  const sectionHeading =
    "font-fraunces text-5xl font-bold leading-tight text-forest md:text-[64px] md:leading-19.75";

  if (!featured) {
    return (
      <main className="mx-auto flex w-full max-w-110 flex-col gap-6.25 px-5">
        <Branding />
        <h2 className={sectionHeading}>No captures yet</h2>
        <Footer />
      </main>
    );
  }

  const heroSighting = getMostRecentSighting(featured);
  const heroPhoto =
    heroSighting?.photos?.[0]?.image_url ?? featured.artwork_url;

  return (
    <main className="mx-auto flex w-full max-w-110 flex-col gap-6.25 px-5">
      <Branding />

      <h2 className={sectionHeading}>
        Most Recent
        <br />
        Capture
      </h2>

      <article className="flex flex-col gap-3">
        <div className="relative aspect-400/328 w-full overflow-hidden border border-sage bg-paper">
          {heroPhoto ? (
            <Image
              src={heroPhoto}
              alt={`Photograph of a ${featured.common_name}`}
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
          <em>{featured.scientific_name}</em>
        </p>
        <h3 className="font-fraunces text-5xl font-normal leading-tight text-forest md:text-[64px] md:leading-19.75">
          {featured.common_name}
        </h3>
        <p className="text-xs leading-4.5 text-olive text-pretty">
          {featured.description}
        </p>

        <DataList>
          {heroSighting ? (
            <>
              <DataRow
                label="Date Captured"
                value={
                  <time dateTime={heroSighting.date_spotted}>
                    {formatDate(heroSighting.date_spotted)}
                  </time>
                }
              />
              <DataRow
                label="Location Captured"
                value={formatLocation(heroSighting)}
              />
            </>
          ) : (
            <DataRow label="Status" value="No sightings yet" />
          )}
          <DataRow label="Rarity" value={formatRarity(featured.rarity)} />
        </DataList>
      </article>

      <h2 className={sectionHeading}>All Captures</h2>

      <section className="flex flex-col gap-2.5" aria-label="All captures">
        {birds.map((bird, index) => {
          const sighting = getMostRecentSighting(bird);
          return (
            <BirdCard
              key={bird.id}
              bird={bird}
              sighting={sighting}
              priority={index < 2}
            />
          );
        })}
      </section>

      <Footer />
    </main>
  );
}
