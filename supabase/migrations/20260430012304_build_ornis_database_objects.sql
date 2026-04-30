create extension if not exists pgcrypto with schema extensions;
create extension if not exists pg_trgm with schema extensions;

set search_path = public, extensions;

create table public.birds (
  id uuid primary key default gen_random_uuid(),
  common_name text not null check (length(btrim(common_name)) > 0),
  scientific_name text not null unique check (length(btrim(scientific_name)) > 0),
  artwork_url text,
  description text,
  created_at timestamp with time zone not null default now()
);

create table public.sightings (
  id uuid primary key default gen_random_uuid(),
  bird_id uuid not null references public.birds(id) on delete cascade,
  date_spotted timestamp with time zone not null,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  city text not null check (length(btrim(city)) > 0),
  state text not null check (length(btrim(state)) > 0),
  country text not null check (length(btrim(country)) > 0),
  location_description text,
  notes text,
  created_at timestamp with time zone not null default now()
);

create table public.sighting_photos (
  id uuid primary key default gen_random_uuid(),
  sighting_id uuid not null references public.sightings(id) on delete cascade,
  image_url text not null check (length(btrim(image_url)) > 0),
  alt_text text,
  caption text,
  is_external_source boolean not null default false,
  created_at timestamp with time zone not null default now()
);

create table public.sighting_audio (
  id uuid primary key default gen_random_uuid(),
  sighting_id uuid not null references public.sightings(id) on delete cascade,
  audio_url text not null check (length(btrim(audio_url)) > 0),
  vocalization_type text,
  created_at timestamp with time zone not null default now()
);

create index sightings_bird_id_idx
  on public.sightings (bird_id);

create index sightings_bird_latest_idx
  on public.sightings (bird_id, date_spotted desc);

create index sightings_city_latest_idx
  on public.sightings (city, date_spotted desc);

create index sightings_state_latest_idx
  on public.sightings (state, date_spotted desc);

create index sightings_country_state_city_latest_idx
  on public.sightings (country, state, city, date_spotted desc);

create index sighting_photos_sighting_id_idx
  on public.sighting_photos (sighting_id);

create index sighting_audio_sighting_id_idx
  on public.sighting_audio (sighting_id);

create index birds_common_name_trgm_idx
  on public.birds using gin (common_name gin_trgm_ops);

create index birds_scientific_name_trgm_idx
  on public.birds using gin (scientific_name gin_trgm_ops);

alter table public.birds enable row level security;
alter table public.sightings enable row level security;
alter table public.sighting_photos enable row level security;
alter table public.sighting_audio enable row level security;

create policy "Public can read birds"
  on public.birds
  for select
  to anon, authenticated
  using (true);

create policy "Public can read sightings"
  on public.sightings
  for select
  to anon, authenticated
  using (true);

create policy "Public can read sighting photos"
  on public.sighting_photos
  for select
  to anon, authenticated
  using (true);

create policy "Public can read sighting audio"
  on public.sighting_audio
  for select
  to anon, authenticated
  using (true);

create view public.gallery_summary_view
with (security_invoker = true)
as
select
  b.id as bird_id,
  b.common_name,
  b.scientific_name,
  b.artwork_url,
  b.description,
  max(s.date_spotted) as latest_sighting_at,
  count(s.id) as sighting_count
from public.birds b
left join public.sightings s on s.bird_id = b.id
group by b.id, b.common_name, b.scientific_name, b.artwork_url, b.description;

create function public.get_gallery_cards(
  search_query text default null,
  filter_city text default null,
  filter_state text default null,
  filter_country text default null,
  page_limit integer default 24,
  cursor_latest_sighting_at timestamp with time zone default null,
  cursor_bird_id uuid default null
)
returns table (
  bird_id uuid,
  common_name text,
  scientific_name text,
  artwork_url text,
  description text,
  latest_sighting_at timestamp with time zone,
  sighting_count bigint
)
language sql
stable
security invoker
set search_path = public
as $$
  with normalized_args as (
    select
      nullif(btrim(search_query), '') as q,
      nullif(btrim(filter_city), '') as city,
      nullif(btrim(filter_state), '') as state,
      nullif(btrim(filter_country), '') as country,
      least(greatest(coalesce(page_limit, 24), 1), 100) as safe_limit
  ),
  matching_cards as (
    select
      b.id as bird_id,
      b.common_name,
      b.scientific_name,
      b.artwork_url,
      b.description,
      max(s.date_spotted) as latest_sighting_at,
      count(s.id) as sighting_count
    from public.birds b
    join public.sightings s on s.bird_id = b.id
    cross join normalized_args args
    where
      (args.q is null or b.common_name ilike '%' || args.q || '%' or b.scientific_name ilike '%' || args.q || '%')
      and (args.city is null or s.city = args.city)
      and (args.state is null or s.state = args.state)
      and (args.country is null or s.country = args.country)
    group by b.id, b.common_name, b.scientific_name, b.artwork_url, b.description
  )
  select
    cards.bird_id,
    cards.common_name,
    cards.scientific_name,
    cards.artwork_url,
    cards.description,
    cards.latest_sighting_at,
    cards.sighting_count
  from matching_cards cards
  cross join normalized_args args
  where
    cursor_latest_sighting_at is null
    or cursor_bird_id is null
    or cards.latest_sighting_at < cursor_latest_sighting_at
    or (cards.latest_sighting_at = cursor_latest_sighting_at and cards.bird_id > cursor_bird_id)
  order by cards.latest_sighting_at desc, cards.bird_id asc
  limit (select safe_limit from normalized_args);
$$;

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values
  (
    'bird-images',
    'bird-images',
    true,
    10485760,
    array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
  ),
  (
    'bird-audio',
    'bird-audio',
    true,
    20971520,
    array['audio/webm', 'audio/mpeg', 'audio/mp4', 'audio/aac', 'audio/wav', 'audio/ogg']
  )
on conflict (id) do update
set
  name = excluded.name,
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types,
  updated_at = now();

grant usage on schema public to anon, authenticated;

grant select on public.birds to anon, authenticated;
grant select on public.sightings to anon, authenticated;
grant select on public.sighting_photos to anon, authenticated;
grant select on public.sighting_audio to anon, authenticated;
grant select on public.gallery_summary_view to anon, authenticated;

grant execute on function public.get_gallery_cards(
  text,
  text,
  text,
  text,
  integer,
  timestamp with time zone,
  uuid
) to anon, authenticated;

comment on table public.birds is 'Taxonomic species records and general species media for Ornis.';
comment on table public.sightings is 'Individual bird sighting events with coordinates and explicit location fields.';
comment on table public.sighting_photos is 'One or more photos associated with each sighting.';
comment on table public.sighting_audio is 'One or more audio clips associated with each sighting.';
comment on view public.gallery_summary_view is 'Default Ornis gallery card source with one row per bird and latest sighting metadata.';
comment on function public.get_gallery_cards(text, text, text, text, integer, timestamp with time zone, uuid)
  is 'Searchable, location-filterable, cursor-paginated gallery card source for Ornis.';
