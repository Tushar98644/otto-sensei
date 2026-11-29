-- Each job's search words (src/lib/job-feed/normalize.ts, searchText), so the public search reads a trigram
-- index, not every job. A stored default, so no row is rewritten here; the next two files fill and index it.
do $$
begin
  if not exists (select 1 from pg_namespace where nspname = 'extensions') then
    create schema extensions;
  end if;
end $$;

-- One enabled elsewhere stays there (moving it needs its owner); the index file finds it through the runner's search path.
create extension if not exists pg_trgm with schema extensions;

alter table public.listings add column search text not null default '';
