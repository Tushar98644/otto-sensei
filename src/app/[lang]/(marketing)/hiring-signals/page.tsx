import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES } from "@/components/site/routes";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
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
import { displayItalic } from "../_components/display-italic";
import { SECTION_TITLE_CLASSES } from "../_components/section";
import { EXAMPLE_ROWS, loadHiringExamples, type HiringExample } from "./examples";
import { WaitlistForm } from "./waitlist-form";

// The live examples are cached a day, so the page is rebuilt as often.
export const revalidate = 86400;

const PATH = "/hiring-signals";
const { days, titles: maxTitles, companies: maxCompanies } = HIRING_SIGNALS_LIMITS;
const HOW_ITEMS = ["count", "titles", "link"] as const;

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
      <Link href={href(ROUTES.privacy)} className="underline underline-offset-2 hover:text-ink">
        {chunk}
      </Link>
    ),
  });
  return (
    <div className="container-page pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Eyebrow className="mb-4">{t.eyebrow}</Eyebrow>
        <h1 className="font-display text-5xl/none font-normal tracking-tight text-ink sm:text-7xl/none">
          {t.title} <em className={cn("block", displayItalic.className)}>{t.titleEm}</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg/7 text-muted sm:text-xl/8">{fmt(t.intro, { days })}</p>
      </div>

      <section aria-labelledby="hiring-example-title" className="mt-20 sm:mt-28">
        <h2 id="hiring-example-title" className={SECTION_TITLE_CLASSES}>
          {t.example.title}
        </h2>
        <p className="mt-4 max-w-prose text-lg/7 text-muted">
          {fmt(t.example.intro, { rows: EXAMPLE_ROWS, brand: BRAND.name })}
        </p>
        {examples ? (
          <div className="mt-10 flex flex-col gap-12">
            {examples.map((example) => (
              <ExampleTable key={example.query} example={example} t={t.example} format={format} />
            ))}
          </div>
        ) : (
          <p className="mt-10 rounded-2xl bg-surface-muted p-6 text-muted">
            {t.example.unavailable}
          </p>
        )}
        <p className="mt-8 max-w-prose text-sm text-subtle">
          {fmt(t.example.note, { brand: BRAND.name })}
        </p>
      </section>

      <section aria-labelledby="hiring-how-title" className="mt-24 sm:mt-32">
        <h2 id="hiring-how-title" className={SECTION_TITLE_CLASSES}>
          {t.how.title}
        </h2>
        <ul className="mt-10 grid gap-8 sm:grid-cols-3">
          {HOW_ITEMS.map((key) => (
            <li key={key} className="flex flex-col gap-2">
              <h3 className="text-lg font-medium text-ink">{t.how.items[key].title}</h3>
              <p className="text-muted">
                {fmt(t.how.items[key].text, { days, titles: maxTitles })}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hiring-use-title" className="mt-24 sm:mt-32">
        <h2 id="hiring-use-title" className={SECTION_TITLE_CLASSES}>
          {t.use.title}
        </h2>
        <p className="mt-4 max-w-prose text-lg/7 text-muted">
          {fmt(t.use.intro, {
            tool: COMPANIES_HIRING_TOOL,
            connector: OTTO_JOBS_SERVER.title,
            brand: BRAND.name,
          })}
        </p>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium text-ink">{t.use.url}</p>
            <Code>{mcpUrl}</Code>
            <p className="text-muted">{t.use.claude}</p>
            <p className="text-muted">{t.use.chatgpt}</p>
            <p className="text-muted">{t.use.code}</p>
            <Code>{claudeCodeCommand(mcpUrl)}</Code>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-sm font-medium text-ink">{t.use.ask}</p>
            <blockquote className="rounded-2xl bg-surface-muted p-6 text-lg/7 text-ink">
              {fmt(t.use.prompt, { tool: COMPANIES_HIRING_TOOL })}
            </blockquote>
            <p className="text-sm text-subtle">{fmt(t.use.limit, { companies: maxCompanies })}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="hiring-waitlist-title" className="mt-24 sm:mt-32">
        <Panel className="grid gap-10 p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 id="hiring-waitlist-title" className={SECTION_TITLE_CLASSES}>
              {t.waitlist.title}
            </h2>
            <p className="mt-4 max-w-prose text-lg/7 text-muted">{t.waitlist.intro}</p>
          </div>
          <WaitlistForm t={t.waitlist} pagePath={localizedPath(locale, PATH)} privacy={privacy} />
        </Panel>
      </section>
    </div>
  );
}

function Code({ children }: { children: string }) {
  return (
    <code className="block overflow-x-auto rounded-xl bg-surface-muted px-4 py-3 font-mono text-sm break-all text-ink">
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
      <h3 id={id} className="text-xl font-medium text-ink">
        {fmt(t.query, { query: example.query })}
      </h3>
      {example.companies.length === 0 ? (
        <p className="mt-4 text-muted">{fmt(t.none, { days })}</p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
          <table aria-labelledby={id} className="w-full min-w-xl text-left text-sm">
            <thead className="bg-surface-muted text-muted">
              <tr>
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
                      className="text-ink underline underline-offset-2"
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
