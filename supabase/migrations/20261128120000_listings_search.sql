-- Each job's search words (src/lib/job-feed/normalize.ts, searchText), so the public search reads a trigram
-- index, not every job. A stored default, so no row is rewritten here; the next two files fill and index it.
do $$
begin
  if not exists (select 1 from pg_namespace where nspname = 'extensions') then
    create schema extensions;
  end if;
end $$;

-- Supabase keeps extensions in their own schema; one enabled elsewhere moves there, so extensions.gin_trgm_ops resolves.
create extension if not exists pg_trgm with schema extensions;
do $$
begin
  if (select n.nspname from pg_extension e join pg_namespace n on n.oid = e.extnamespace where e.extname = 'pg_trgm') <> 'extensions' then
    alter extension pg_trgm set schema extensions;
  end if;
end $$;

alter table public.listings add column search text not null default '';
