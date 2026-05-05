alter table public.sighting_audio
  add column duration_seconds int;

comment on column public.sighting_audio.duration_seconds
  is 'Audio clip length in seconds, populated at upload time from decoded file metadata.';
