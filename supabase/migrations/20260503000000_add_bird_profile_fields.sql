create type public.bird_rarity as enum ('common', 'uncommon', 'rare', 'very_rare');

alter table public.birds
  add column diet text,
  add column rarity public.bird_rarity,
  add column habitat text,
  add column fun_fact text;
