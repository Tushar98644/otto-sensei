import { IntentLink } from "@/components/site/intent-link";
import k from "@/components/site-v2/kit.module.css";
import { fmt } from "@/i18n/format";
import type { Format } from "@/i18n/intl";
import type { Localize } from "@/i18n/pages";
import type { CompanyEntry } from "@/lib/job-feed/public-pages";
import { cityName } from "@/lib/job-feed/public-pages-load";
import { SOURCE_INFO } from "@/lib/job-feed/sources";
import { companyPath } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { LINK_CLASSES } from "../../ats/_components/guide-parts";
import type { JobWords } from "../../startup-jobs/_components/job-parts";

const CELL = "border-b border-border py-3 pr-4 align-baseline text-[15px]/6";
const HEAD = cn(k.km, "border-b border-border py-3 pr-4 text-left font-medium");

// Companies as a plain table: name, open jobs, main city and hiring system; phones keep the first two.
export function CompanyTable({
  companies,
  t,
  format,
  href,
  caption,
}: {
  companies: readonly CompanyEntry[];
  t: JobWords;
  format: Format;
  href: Localize;
  caption: string;
}) {
  const { columns } = t.companies;
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border-t border-border">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={HEAD}>
              {columns.company}
            </th>
            <th scope="col" className={cn(HEAD, "text-right sm:text-left")}>
              {columns.jobs}
            </th>
            <th scope="col" className={cn(HEAD, "hidden sm:table-cell")}>
              {columns.city}
            </th>
            <th scope="col" className={cn(HEAD, "hidden md:table-cell")}>
              {columns.system}
            </th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr key={company.slug}>
              <th scope="row" className={cn(CELL, "text-left font-normal")}>
                <IntentLink href={href(companyPath(company.slug))} className={LINK_CLASSES}>
                  {company.name}
                </IntentLink>
                {company.yc ? (
                  <span className={cn(k.km, "ml-2")}>{fmt(t.card.yc, { batch: company.yc })}</span>
                ) : null}
              </th>
              <td className={cn(CELL, "text-right text-ink tabular-nums sm:text-left")}>
                {format.number(company.jobs)}
              </td>
              <td className={cn(CELL, "hidden text-muted sm:table-cell")}>
                {cityName(company.city) ?? ""}
              </td>
              <td className={cn(CELL, "hidden text-muted md:table-cell")}>
                {company.sources[0] ? SOURCE_INFO[company.sources[0]].name : ""}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
