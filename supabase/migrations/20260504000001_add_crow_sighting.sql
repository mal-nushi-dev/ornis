-- Insert sighting for American Crow
-- Note: We use a subquery to find the bird_id by slug to be safe,
-- though the user provided 'a6e82fe4-cb1f-4527-b14b-1349da06094f'.
insert into public.sightings (
  bird_id,
  date_spotted,
  latitude,
  longitude,
  city,
  state,
  country,
  location_description
)
select
  id,
  '2025-07-28 20:40:00-05', -- 08:40 PM EST (UTC-5)
  35.217092,
  -80.853528,
  'Charlotte',
  'NC',
  'USA',
  'My Southend apartment'
from public.birds
where slug = 'american-crow'
limit 1;
