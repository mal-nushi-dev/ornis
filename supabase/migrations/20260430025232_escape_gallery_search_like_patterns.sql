create or replace function public.get_gallery_cards(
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
  with raw_args as (
    select
      nullif(btrim(search_query), '') as q,
      nullif(btrim(filter_city), '') as city,
      nullif(btrim(filter_state), '') as state,
      nullif(btrim(filter_country), '') as country,
      least(greatest(coalesce(page_limit, 24), 1), 100) as safe_limit
  ),
  normalized_args as (
    select
      raw_args.*,
      replace(replace(replace(raw_args.q, E'\\', E'\\\\'), '%', E'\\%'), '_', E'\\_') as escaped_q
    from raw_args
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
      (
        args.q is null
        or b.common_name ilike '%' || args.escaped_q || '%' escape E'\\'
        or b.scientific_name ilike '%' || args.escaped_q || '%' escape E'\\'
      )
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
    (cursor_latest_sighting_at is null and cursor_bird_id is null)
    or (
      cursor_latest_sighting_at is not null
      and cursor_bird_id is not null
      and (
        cards.latest_sighting_at < cursor_latest_sighting_at
        or (cards.latest_sighting_at = cursor_latest_sighting_at and cards.bird_id > cursor_bird_id)
      )
    )
  order by cards.latest_sighting_at desc, cards.bird_id asc
  limit (select safe_limit from normalized_args);
$$;

comment on function public.get_gallery_cards(text, text, text, text, integer, timestamp with time zone, uuid)
  is 'Searchable, location-filterable, cursor-paginated gallery card source for Ornis. Escapes LIKE pattern characters in search text.';
