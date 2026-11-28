-- no-transaction
-- The public search's words (src/lib/job-feed/public-search.ts) on jobs that aren't copies or general applications.
create index concurrently if not exists listings_search_idx
  on public.listings using gin (search extensions.gin_trgm_ops) where (flags & 18) = 0;
