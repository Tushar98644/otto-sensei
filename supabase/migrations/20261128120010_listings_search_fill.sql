-- no-transaction
-- Fills listings.search for the jobs stored before it, 5,000 rows a transaction, so the ingest never waits long on a row
-- and a retry skips the rows done. SQL folds accents and case close to searchText, not exactly; the next match index
-- rebuild rewrites each row that differs, and the jobs an old app stores during the deploy.
do $$
declare
  after bigint := -9223372036854775807 - 1;
  upto bigint;
  -- Read once: a join to skills for each job made the fill 30 times slower.
  skill_names jsonb := (select coalesce(jsonb_object_agg(sid, skill), '{}') from public.skills where sid is not null);
begin
  loop
    perform set_config('lock_timeout', '5s', true);
    select max(id) into upto
      from (select id from public.listings where id > after order by id limit 5000) batch;
    exit when upto is null;
    update public.listings l
      set search = (
        select ' ' || coalesce(string_agg(word, ' ' order by word collate "C"), '') || ' '
        from (
          select distinct word
          from regexp_split_to_table(
            lower(regexp_replace(normalize(
              coalesce(nullif(l.title_text, ''), t.text) || ' ' ||
              coalesce(nullif(l.company, ''), b.company) || ' ' ||
              l.location || ' ' ||
              coalesce((select string_agg(skill_names ->> u.sid::text, ' ') from unnest(l.skills) u (sid)), '') || ' ' ||
              -- An opening is found by its copies' places too.
              case when (l.flags & 32) <> 0 then coalesce((
                select string_agg(c.location, ' ')
                from public.listings c
                where (c.flags & 16) <> 0 and c.board = l.board and c.grp = l.grp
              ), '') else '' end,
              nfkd), '[\u0300-\u036f\u3099\u309a]', '', 'g')),
            '[^[:alnum:]]+') as word
          where word <> ''
        ) words
      )
      from public.titles t, public.job_boards b
      where l.id > after and l.id <= upto and l.search = ''
        and t.id = l.title and b.id = l.board;
    after := upto;
    commit;
  end loop;
end $$;
