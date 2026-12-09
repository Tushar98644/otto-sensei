-- Startup boards: a seed's startup flag and its Y Combinator batch, for the Startup filter and the public startup job pages.
alter table public.job_boards add column if not exists startup boolean not null default false;
alter table public.job_boards add column if not exists yc text;
