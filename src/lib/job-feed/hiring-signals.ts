import { and, inArray, sql } from "drizzle-orm";
import type { Db } from "@/db/client";
import { jobBoards, listings, titles } from "@/db/schema";
import { DAY_MS } from "@/lib/time";
import { careersUrl } from "./careers";
import { FLAG, toMinutes } from "./codes";
import { PUBLIC_SEARCH_LIMITS, remoteOnly, wordConditions } from "./public-search";
import { queryWords, rowsOf, shownConditions } from "./records";
import { sourceCredit } from "./sources";
import type { BoardSource } from "./types";

export const HIRING_SIGNALS_LIMITS = {
  companies: 15,
  titles: 3,
  days: 30,
  timeout: PUBLIC_SEARCH_LIMITS.timeout,
} as const;

// Employers' own boards only: feeds (Himalayas, Remote OK, Jobicy, USAJOBS) never count, and a Jobvite id names no careers page to link.
export const HIRING_SIGNAL_SOURCES = [
  "greenhouse",
  "lever",
  "ashby",
  "workable",
  "recruitee",
  "personio",
  "workday",
  "gem",
  "pinpoint",
] as const satisfies readonly BoardSource[];

// Counts and titles only, never a job's text.
export type HiringCompany = {
  company: string;
  roles: number;
  titles: string[];
  careersUrl: string;
  sourceCredit: string;
};

export type HiringSignals = { companies: HiringCompany[]; totalCompanies: number };

type Row = {
  company: string;
  roles: number;
  total: number;
  source: BoardSource;
  token: string;
  titles: string[] | string;
};

// A driver may hand json back as text.
function titleList(value: string[] | string): string[] {
  const list: unknown = typeof value === "string" ? JSON.parse(value) : value;
  return Array.isArray(list)
    ? list.filter((title): title is string => typeof title === "string")
    : [];
}

// Employers with the most matching openings first posted in the last 30 days, in one bounded query.
export async function companiesHiring(
  db: Db,
  filters: { q: string; remote?: boolean },
  now: number,
): Promise<HiringSignals> {
  const words = queryWords(filters.q);
  const name = sql`coalesce(nullif(${listings.company}, ''), ${jobBoards.company})`;
  return db.transaction(async (tx) => {
    await tx.execute(
      sql`set local statement_timeout = ${sql.raw(`'${HIRING_SIGNALS_LIMITS.timeout}'`)}`,
    );
    const conditions = [
      shownConditions(now),
      sql`least(${listings.posted}, ${listings.seen}) >= ${toMinutes(now - HIRING_SIGNALS_LIMITS.days * DAY_MS)}`,
      sql`(${listings.flags} & ${sql.raw(String(FLAG.copy))}) = 0`,
      inArray(jobBoards.source, [...HIRING_SIGNAL_SOURCES]),
      sql`${name} <> ''`,
      ...(await wordConditions(tx, words)),
    ];
    if (filters.remote) conditions.push(remoteOnly());
    const rows = rowsOf<Row>(
      await tx.execute(sql`
        with matched as materialized (
          select ${listings.board} as board, ${name} as company, lower(${name}) as key,
            coalesce(nullif(${listings.titleText}, ''), ${titles.text}) as title,
            least(${listings.posted}, ${listings.seen}) as at
          from ${listings}
          join ${titles} on ${titles.id} = ${listings.title}
          join ${jobBoards} on ${jobBoards.id} = ${listings.board}
          where ${and(...conditions)}
        ), top as (
          select key, mode() within group (order by company) as company,
            mode() within group (order by board) as board,
            count(*)::int as roles, max(at) as newest, (count(*) over ())::int as total
          from matched
          group by key
          order by roles desc, newest desc, key
          limit ${HIRING_SIGNALS_LIMITS.companies}::int
        )
        select top.company, top.roles, top.total, b.source, b.token,
          (select coalesce(json_agg(x.title order by x.at desc, x.title), '[]'::json) from (
            select m.title, max(m.at) as at from matched m where m.key = top.key
            group by m.title order by at desc, m.title
            limit ${HIRING_SIGNALS_LIMITS.titles}::int
          ) x) as titles
        from top
        join ${jobBoards} b on b.id = top.board
        order by top.roles desc, top.newest desc, top.key
      `),
    );
    const companies = rows.flatMap((row) => {
      const url = careersUrl(row.source, row.token);
      if (!url) return [];
      return [
        {
          company: row.company,
          roles: Number(row.roles),
          titles: titleList(row.titles),
          careersUrl: url,
          sourceCredit: sourceCredit(row.source),
        },
      ];
    });
    return { companies, totalCompanies: Number(rows[0]?.total ?? 0) };
  });
}
