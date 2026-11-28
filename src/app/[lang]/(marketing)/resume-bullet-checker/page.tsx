import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { loginHref } from "@/components/account/next-path";
import {
  BulletCheckerTool,
  type LinkedPair,
} from "@/components/bullet-checker/bullet-checker-tool";
import { examplePairs, type ExamplePairs } from "@/components/bullet-checker/example-pairs";
import { Otto } from "@/components/mascot/otto";
import { IntentLink } from "@/components/site/intent-link";
import { JsonLd } from "@/components/site/json-ld";
import { ROUTES } from "@/components/site/routes";
import { buttonClasses } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Panel } from "@/components/ui/panel";
import { BRAND } from "@/config/brand";
import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import type { Localize } from "@/i18n/pages";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { getFormat, getLocale, getMessages } from "@/i18n/server";
import { appUrl } from "@/lib/env";
import { contentLangOf } from "@/lib/i18n/languages";
import { PASTED_LINES_MAX } from "@/lib/lint/pasted";
import type { LintIssueId } from "@/lib/lint/types";
import { faqJsonLd, freeToolJsonLd } from "@/lib/seo/json-ld";
import type { RoleExample } from "@/lib/seo-pages/examples";
import { examplesIn } from "@/lib/seo-pages/locales/examples";
import { examplePath } from "@/lib/seo-pages/paths";
import { BULLET_CHECKER_PAGE } from "@/lib/seo-pages/tools/bullet-checker";
import { cn } from "@/lib/utils";
import { displayItalic } from "../_components/display-italic";
import { FaqList, faqEntries } from "../_components/faq-list";
import { SECTION_TITLE_CLASSES } from "../_components/section";
import { bulletCheckerFaq } from "./faq";

const PATH = BULLET_CHECKER_PAGE.path;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMessages("bulletChecker");
  const format = await getFormat();
  const description = fmt(meta.description, { max: format.number(PASTED_LINES_MAX) });
  return localizedMetadata({ title: meta.title, description, path: PATH });
}

// The first example's weak lines and one of its strong ones, so the sample shows flags and a clean line.
function sampleLines(examples: readonly RoleExample[]): string[] {
  const lines = examples[0]?.lines ?? [];
  const strong = lines[0]?.strong;
  return [...lines.map((line) => line.weak), ...(strong ? [strong] : [])];
}

function linkedPairs(
  pairs: ExamplePairs,
  href: Localize,
): Partial<Record<LintIssueId, LinkedPair>> {
  return Object.fromEntries(
    Object.entries(pairs).map(([id, { slug, ...pair }]) => [
      id,
      { ...pair, href: href(examplePath(slug)) },
    ]),
  );
}

export default async function BulletCheckerPage() {
  await requirePublished(PATH);
  const t = await getMessages("bulletChecker");
  const lint = await getMessages("lint");
  const { chips } = await getMessages("studioEditor");
  const locale = await getLocale();
  const format = await getFormat();
  const href = await getLocalize();
  const examples = await examplesIn(locale);
  const faq = bulletCheckerFaq(t.faq, format, href);
  const why = Object.fromEntries(
    Object.entries(lint.help).map(([id, help]) => [id, help.why]),
  ) as Record<LintIssueId, string>;
  const app = {
    name: fmt(t.toolName, { brand: BRAND.name }),
    path: href(PATH),
    description: t.intro,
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
          <p className="mt-6 max-w-xl text-lg/7 text-muted sm:text-xl/8">{t.intro}</p>
        </div>
        <Panel className="mx-auto mt-12 max-w-3xl sm:mt-16">
          <BulletCheckerTool
            t={t.tool}
            lint={{ quote: lint.quote, issues: lint.issues }}
            why={why}
            labels={chips}
            locale={locale}
            pairs={linkedPairs(examplePairs(examples, contentLangOf(locale) ?? "en"), href)}
            sample={sampleLines(examples)}
            fixHref={href(loginHref(ROUTES.studio))}
          />
        </Panel>
        <section
          aria-labelledby="bullet-checker-faq-title"
          className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-3"
        >
          <h2 id="bullet-checker-faq-title" className={SECTION_TITLE_CLASSES}>
            {t.faqTitle}
          </h2>
          <FaqList items={faq} className="lg:col-span-2" />
        </section>
      </div>
      <ClosingPanel t={t.closing} />
    </>
  );
}

// The check above is this page's main action, so the studio link here is a second one.
function ClosingPanel({ t }: { t: Messages["bulletChecker"]["closing"] }) {
  return (
    <section aria-labelledby="bullet-checker-end-title" className="py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col items-center rounded-3xl bg-surface-muted px-6 py-16 text-center sm:py-24">
          <Otto pose="read" size={144} title={t.otto} className="size-28 sm:size-36" />
          <h2 id="bullet-checker-end-title" className={cn("mt-8", SECTION_TITLE_CLASSES)}>
            {t.title}
          </h2>
          <IntentLink
            href={ROUTES.studio}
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
