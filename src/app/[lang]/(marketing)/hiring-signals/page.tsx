import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES } from "@/components/site/routes";
import k from "@/components/site-v2/kit.module.css";
import { BRAND } from "@/config/brand";
import { fmt } from "@/i18n/format";
import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import { localizedPath } from "@/i18n/pages";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { rich } from "@/i18n/rich";
import { getFormat, getLocale, getMessages } from "@/i18n/server";
import { HIRING_SIGNALS_LIMITS } from "@/lib/job-feed/hiring-signals";
import { SOURCE_INFO } from "@/lib/job-feed/sources";
import {
  claudeCodeCommand,
  COMPANIES_HIRING_TOOL,
  OTTO_JOBS_PATH,
  OTTO_JOBS_SERVER,
} from "@/lib/mcp/server-info";
import { absoluteUrl } from "@/lib/seo/urls";
import { cn } from "@/lib/utils";
import {
  FrameGap,
  FramedSection,
  Frames,
  SECTION_TITLE_CLASSES,
  ToolHero,
} from "../_components/section";
import { EXAMPLE_ROWS, loadHiringExamples, type HiringExample } from "./examples";
import { WaitlistForm } from "./waitlist-form";

// The live examples are cached a day, so the page is rebuilt as often.
export const revalidate = 86400;

const PATH = "/hiring-signals";
const { days, titles: maxTitles, companies: maxCompanies } = HIRING_SIGNALS_LIMITS;
const HOW_ITEMS = ["count", "titles", "link"] as const;

const LEAD_CLASSES = cn(k.lead, "mt-5 max-w-prose");

type Words = Messages["hiringSignals"];

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMessages("hiringSignals");
  return localizedMetadata({
    title: meta.title,
    description: fmt(meta.description, { days, connector: OTTO_JOBS_SERVER.title }),
    path: PATH,
  });
}

export default async function HiringSignalsPage() {
  await requirePublished(PATH);
  const [t, format, locale, href, examples] = await Promise.all([
    getMessages("hiringSignals"),
    getFormat(),
    getLocale(),
    getLocalize(),
    loadHiringExamples(),
  ]);
  const mcpUrl = absoluteUrl(OTTO_JOBS_PATH);
  const privacy = rich(t.waitlist.privacy, {
    link: (chunk) => (
      <Link
        href={href(ROUTES.privacy)}
        className="rounded-sm underline decoration-(--line-2) underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
      >
        {chunk}
      </Link>
    ),
  });
  return (
    <>
      <ToolHero eyebrow={t.eyebrow} title={t.title} titleEm={t.titleEm}>
        {fmt(t.intro, { days })}
      </ToolHero>
      <Frames className="pb-24 sm:pb-32">
        <FrameGap top />
        <FramedSection labelledBy="hiring-example-title">
          <h2 id="hiring-example-title" className={SECTION_TITLE_CLASSES}>
            {t.example.title}
          </h2>
          <p className={LEAD_CLASSES}>
            {fmt(t.example.intro, { rows: EXAMPLE_ROWS, brand: BRAND.name })}
          </p>
          {examples ? (
            <div className="mt-10 flex flex-col gap-12">
              {examples.map((example) => (
                <ExampleTable key={example.query} example={example} t={t.example} format={format} />
              ))}
            </div>
          ) : (
            <p className={cn(k.pnl, k.body, "mt-10 p-6")}>{t.example.unavailable}</p>
          )}
          <p className="mt-8 max-w-prose text-sm/6 text-pretty text-subtle">
            {fmt(t.example.note, { brand: BRAND.name })}
          </p>
        </FramedSection>
        <FrameGap />
        <FramedSection labelledBy="hiring-how-title">
          <h2 id="hiring-how-title" className={SECTION_TITLE_CLASSES}>
            {t.how.title}
          </h2>
          <ul role="list" className="mt-10 grid gap-4 sm:grid-cols-3">
            {HOW_ITEMS.map((key) => (
              <li key={key} className={k.card}>
                <div className={k.cb}>
                  <h3 className={k.ct}>{t.how.items[key].title}</h3>
                  <p className={cn(k.cbd, "mt-3")}>
                    {fmt(t.how.items[key].text, { days, titles: maxTitles })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </FramedSection>
        <FrameGap />
        <FramedSection labelledBy="hiring-use-title">
          <h2 id="hiring-use-title" className={SECTION_TITLE_CLASSES}>
            {t.use.title}
          </h2>
          <p className={LEAD_CLASSES}>
            {fmt(t.use.intro, {
              tool: COMPANIES_HIRING_TOOL,
              connector: OTTO_JOBS_SERVER.title,
              brand: BRAND.name,
            })}
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div className={cn(k.body, "flex min-w-0 flex-col gap-4")}>
              <p className={k.label}>{t.use.url}</p>
              <Code>{mcpUrl}</Code>
              <p>{t.use.claude}</p>
              <p>{t.use.chatgpt}</p>
              <p>{t.use.code}</p>
              <Code>{claudeCodeCommand(mcpUrl)}</Code>
            </div>
            <div className="flex min-w-0 flex-col gap-4">
              <p className={k.label}>{t.use.ask}</p>
              <blockquote className={cn(k.pnl, "p-6 text-lg/7 text-pretty text-ink sm:p-8")}>
                {fmt(t.use.prompt, { tool: COMPANIES_HIRING_TOOL })}
              </blockquote>
              <p className="text-sm/6 text-subtle">
                {fmt(t.use.limit, { companies: maxCompanies })}
              </p>
            </div>
          </div>
        </FramedSection>
        <FrameGap />
        <FramedSection
          labelledBy="hiring-waitlist-title"
          className="grid gap-10 lg:grid-cols-2 lg:gap-12"
        >
          <div>
            <h2 id="hiring-waitlist-title" className={SECTION_TITLE_CLASSES}>
              {t.waitlist.title}
            </h2>
            <p className={LEAD_CLASSES}>{t.waitlist.intro}</p>
          </div>
          <div className={k.card}>
            <div className={cn(k.cb, "sm:p-6")}>
              <WaitlistForm
                t={t.waitlist}
                pagePath={localizedPath(locale, PATH)}
                privacy={privacy}
              />
            </div>
          </div>
        </FramedSection>
        <FrameGap />
      </Frames>
    </>
  );
}

function Code({ children }: { children: string }) {
  return (
    <code
      className={cn(
        k.mono,
        "block overflow-x-auto rounded-xl bg-surface px-4 py-3 text-[13px]/6 break-all text-ink shadow-(--sh-1) ring-1 ring-(--line)",
      )}
    >
      {children}
    </code>
  );
}

function ExampleTable({
  example,
  t,
  format,
}: {
  example: HiringExample;
  t: Words["example"];
  format: Format;
}) {
  const id = `hiring-${example.query.replace(/\W+/g, "-")}`;
  const more = example.totalCompanies - example.companies.length;
  return (
    <div>
      <h3 id={id} className={k.h3}>
        {fmt(t.query, { query: example.query })}
      </h3>
      {example.companies.length === 0 ? (
        <p className={cn(k.body, "mt-4")}>{fmt(t.none, { days })}</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl bg-surface shadow-(--sh-1) ring-1 ring-(--line)">
          <table aria-labelledby={id} className="w-full min-w-xl text-left text-sm">
            <thead className="bg-(--bg-2)">
              <tr className={k.km}>
                <th scope="col" className="px-4 py-3 font-medium">
                  {t.company}
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  {fmt(t.roles, { days })}
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  {t.titles}
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  {t.careers}
                </th>
              </tr>
            </thead>
            <tbody>
              {example.companies.map((company) => (
                <tr key={company.careersUrl + company.company} className="border-t border-border">
                  <th scope="row" className="px-4 py-3 font-medium text-ink">
                    {company.company}
                  </th>
                  <td className="px-4 py-3 text-right text-ink tabular-nums">
                    {format.number(company.roles)}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {format.list(company.titles, { type: "unit", style: "short" })}
                  </td>
                  <td className="px-4 py-3">
                    <a
                      href={company.careersUrl}
                      rel="noopener"
                      target="_blank"
                      className="rounded-sm font-medium text-ink underline decoration-(--line-2) underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      <span className="sr-only">
                        {fmt(t.careersLink, { company: company.company })}{" "}
                      </span>
                      {fmt(t.via, { source: SOURCE_INFO[company.source].name })}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {more > 0 ? (
            <p className="border-t border-border px-4 py-3 text-sm text-subtle">
              {format.plural(t.more, more)}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
