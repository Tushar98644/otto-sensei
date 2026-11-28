import { ArrowRight, CircleCheck } from "lucide-react";
import type { Metadata } from "next";
import { Otto } from "@/components/mascot/otto";
import { ResumeCheckerTool } from "@/components/resume-checker/resume-checker-tool";
import { IntentLink } from "@/components/site/intent-link";
import { JsonLd } from "@/components/site/json-ld";
import { buttonClasses } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { BRAND } from "@/config/brand";
import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { getFormat, getLocale, getMessages, MessagesFor } from "@/i18n/server";
import { appUrl } from "@/lib/env";
import { faqJsonLd, freeToolJsonLd } from "@/lib/seo/json-ld";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { CHECK_IDS, CHECK_NAMES, RESUME_CHECKER_PAGE } from "@/lib/seo-pages/tools/resume-checker";
import { cn } from "@/lib/utils";
import { displayItalic } from "../_components/display-italic";
import { FaqList, faqEntries } from "../_components/faq-list";
import { SECTION_TITLE_CLASSES } from "../_components/section";
import { resumeCheckerFaq } from "./faq";
import { RESUME_CHECKER_TOOL_NAMESPACES } from "./namespaces";

const PATH = RESUME_CHECKER_PAGE.path;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMessages("resumeChecker");
  return localizedMetadata({ title: meta.title, description: meta.description, path: PATH });
}

export default async function ResumeCheckerPage() {
  await requirePublished(PATH);
  const t = await getMessages("resumeChecker");
  const checks = await getMessages("fileChecks");
  const locale = await getLocale();
  const format = await getFormat();
  const href = await getLocalize();
  const faq = resumeCheckerFaq(t.faq, format, href);
  const count = format.number(CHECK_IDS.length);
  const intro = fmt(t.intro, { count });
  const app = {
    name: fmt(t.toolName, { brand: BRAND.name }),
    path: href(PATH),
    description: intro,
  };
  return (
    <>
      <JsonLd data={freeToolJsonLd(app, appUrl(), locale)} />
      <JsonLd data={faqJsonLd(faqEntries(faq), locale)} />
      <div className="container-page pt-16 sm:pt-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow className="mb-4">{t.eyebrow}</Eyebrow>
          <h1 className="font-display text-5xl/none font-normal tracking-tight text-ink sm:text-7xl/none">
            {t.title} <em className={cn("block", displayItalic.className)}>{t.titleEm}</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg/7 text-muted sm:text-xl/8">{intro}</p>
        </div>
        <Panel className="mt-12 sm:mt-16">
          <MessagesFor namespaces={RESUME_CHECKER_TOOL_NAMESPACES}>
            <ResumeCheckerTool t={t.tool} />
          </MessagesFor>
        </Panel>
        <section
          aria-labelledby="resume-checker-checks-title"
          className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-3"
        >
          <div className="flex flex-col gap-4">
            <h2 id="resume-checker-checks-title" className={SECTION_TITLE_CLASSES}>
              {t.checks.title}
            </h2>
            <p className="text-base/7 text-muted">{fmt(t.checks.intro, { count })}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-2">
            {CHECK_IDS.map((id) => (
              <li key={id} className="flex items-center gap-3 rounded-2xl bg-surface-muted p-4">
                <CircleCheck className="size-5 shrink-0 text-pass" aria-hidden />
                <span className="text-base/6 text-ink">
                  {checks.results[CHECK_NAMES[id]].title}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section
          aria-labelledby="resume-checker-faq-title"
          className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-3"
        >
          <h2 id="resume-checker-faq-title" className={SECTION_TITLE_CLASSES}>
            {t.faqTitle}
          </h2>
          <FaqList items={faq} className="lg:col-span-2" />
        </section>
      </div>
      <ClosingPanel t={t.closing} href={href(SEO_PATHS.jobMatch)} />
    </>
  );
}

// The check above is this page's main action, so the job match link here is a second one.
function ClosingPanel({ t, href }: { t: Messages["resumeChecker"]["closing"]; href: string }) {
  return (
    <section aria-labelledby="resume-checker-end-title" className="py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col items-center rounded-3xl bg-surface-muted px-6 py-16 text-center sm:py-24">
          <Otto pose="read" size={144} title={t.otto} className="size-28 sm:size-36" />
          <h2 id="resume-checker-end-title" className={cn("mt-8", SECTION_TITLE_CLASSES)}>
            {t.title}
          </h2>
          <IntentLink
            href={href}
            className={buttonClasses({
              variant: "secondary",
              size: "lg",
              className: "mt-8 w-full sm:w-auto",
            })}
          >
            {t.cta}
            <ArrowRight />
          </IntentLink>
          <p className="mt-3 text-sm text-subtle">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
