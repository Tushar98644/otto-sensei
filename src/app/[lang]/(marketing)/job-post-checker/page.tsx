import type { Metadata } from "next";
import { JobPostCheckerTool } from "@/components/job-post-checker/job-post-checker-tool";
import { JsonLd } from "@/components/site/json-ld";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { BRAND } from "@/config/brand";
import { fmt } from "@/i18n/format";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { getFormat, getLocale, getMessages } from "@/i18n/server";
import { FRESH_FOR_MS } from "@/lib/job-feed/records";
import { appUrl } from "@/lib/env";
import { faqJsonLd, freeToolJsonLd } from "@/lib/seo/json-ld";
import { DAY_MS } from "@/lib/time";
import { cn } from "@/lib/utils";
import { displayItalic } from "../_components/display-italic";
import { FaqList, faqEntries } from "../_components/faq-list";
import { SECTION_TITLE_CLASSES } from "../_components/section";
import { jobPostCheckerFaq } from "./faq";

const PATH = "/job-post-checker";

const FRESH_DAYS = Math.round(FRESH_FOR_MS / DAY_MS);

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMessages("jobPostChecker");
  return localizedMetadata({
    title: meta.title,
    description: meta.description,
    path: PATH,
  });
}

export default async function JobPostCheckerPage() {
  await requirePublished(PATH);
  const t = await getMessages("jobPostChecker");
  const locale = await getLocale();
  const format = await getFormat();
  const href = await getLocalize();
  const faq = jobPostCheckerFaq(t.faq, format, FRESH_DAYS);
  const app = {
    name: fmt(t.toolName, { brand: BRAND.name }),
    path: href(PATH),
    description: t.intro,
  };
  return (
    <>
      <JsonLd data={freeToolJsonLd(app, appUrl(), locale)} />
      <JsonLd data={faqJsonLd(faqEntries(faq), locale)} />
      <div className="container-page pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow className="mb-4">{t.eyebrow}</Eyebrow>
          <h1 className="font-display text-5xl/none font-normal tracking-tight text-ink sm:text-7xl/none">
            {t.title} <em className={cn("block", displayItalic.className)}>{t.titleEm}</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg/7 text-muted sm:text-xl/8">{t.intro}</p>
        </div>
        <Panel className="mt-12 sm:mt-16">
          <JobPostCheckerTool
            words={{ tool: t.tool, families: t.families, levels: t.levels }}
            locale={locale}
            days={FRESH_DAYS}
          />
        </Panel>
        <section
          aria-labelledby="job-post-checker-faq-title"
          className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-3"
        >
          <h2 id="job-post-checker-faq-title" className={SECTION_TITLE_CLASSES}>
            {t.faqTitle}
          </h2>
          <FaqList items={faq} className="lg:col-span-2" />
        </section>
      </div>
    </>
  );
}
