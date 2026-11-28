import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import { Otto } from "@/components/mascot/otto";
import { PORTFOLIO_ROUTE } from "@/components/portfolio/route";
import { IntentLink } from "@/components/site/intent-link";
import { JsonLd } from "@/components/site/json-ld";
import { ROUTES } from "@/components/site/routes";
import { buttonClasses } from "@/components/ui/button";
import { PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import type { Localize } from "@/i18n/pages";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { getFormat, getLocale, getMessages } from "@/i18n/server";
import { trialOffered } from "@/lib/billing/intervals";
import { PORTFOLIO_TEMPLATE_INFO } from "@/lib/portfolio/templates";
import { faqJsonLd } from "@/lib/seo/json-ld";
import { fitTitle } from "@/lib/seo-pages/pages";
import { cn } from "@/lib/utils";
import { displayItalic } from "../_components/display-italic";
import { faqEntries, FaqList } from "../_components/faq-list";
import { NoteRows } from "../_components/note-rows";
import { priceCopy } from "../_components/price-copy";
import { SECTION_TITLE_CLASSES } from "../_components/section";
import { Breadcrumbs, H2_CLASSES, PAGE_CLASSES, PageIntro } from "../ats/_components/guide-parts";
import {
  GITHUB_PORTFOLIO_DESIGNS,
  GITHUB_PORTFOLIO_PATH,
  githubPortfolioCopy,
  type GitHubPortfolioMessages,
} from "./content";
import { DesignShot } from "./design-shot";

const PATH = GITHUB_PORTFOLIO_PATH;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMessages("githubPortfolio");
  return localizedMetadata({
    ...fitTitle(meta.title),
    description: fmt(meta.description, { pro: PLANS.pro.name }),
    path: PATH,
  });
}

function Actions({
  t,
  href,
  note,
  className,
}: {
  t: GitHubPortfolioMessages;
  href: Localize;
  note: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <IntentLink
          href={href(PORTFOLIO_ROUTE)}
          className={buttonClasses({ size: "lg", className: "w-full sm:w-auto" })}
        >
          {t.action}
          <ArrowRight />
        </IntentLink>
        <IntentLink
          href={href(ROUTES.pricing)}
          className={buttonClasses({
            variant: "secondary",
            size: "lg",
            className: "w-full sm:w-auto",
          })}
        >
          {fmt(t.seePlan, { pro: PLANS.pro.name })}
        </IntentLink>
      </div>
      <p className="mt-3 text-sm/6 text-pretty text-subtle">{note}</p>
    </div>
  );
}

// The import itself stays behind sign-in: GitHub is read only from an account its owner connected.
export default async function GitHubPortfolioPage() {
  await requirePublished(PATH);
  const [t, pricing, format, href, language] = await Promise.all([
    getMessages("githubPortfolio"),
    getMessages("pricing"),
    getFormat(),
    getLocalize(),
    getLocale(),
  ]);
  const copy = githubPortfolioCopy(t, format, priceCopy(pricing, format), trialOffered());
  return (
    <div className={PAGE_CLASSES}>
      <JsonLd data={faqJsonLd(faqEntries(copy.faq), language)} />
      <Breadcrumbs
        language={language}
        label={t.breadcrumb}
        crumbs={[
          { name: t.home, path: href(ROUTES.home) },
          { name: t.crumb, path: href(PATH) },
        ]}
      />
      <PageIntro
        eyebrow={copy.eyebrow}
        title={
          <>
            {t.title} <em className={displayItalic.className}>{t.titleEm}</em>
          </>
        }
      >
        <p>{t.intro}</p>
      </PageIntro>
      <Actions t={t} href={href} note={copy.planNote} className="mt-8" />

      <section aria-labelledby="reads-title" className="mt-24 sm:mt-32">
        <h2 id="reads-title" className={H2_CLASSES}>
          {t.reads.title}
        </h2>
        <NoteRows notes={copy.reads} className="mt-8" />
      </section>

      <section aria-labelledby="designs-title" className="mt-24 sm:mt-32">
        <h2 id="designs-title" className={H2_CLASSES}>
          {copy.designsTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-base/7 text-pretty text-muted">{t.designs.intro}</p>
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2">
          {GITHUB_PORTFOLIO_DESIGNS.map((id) => (
            <DesignShot
              key={id}
              id={id}
              alt={fmt(t.designs.alt, { name: PORTFOLIO_TEMPLATE_INFO[id].name })}
              text={t.designs.items[id]}
              sizes="(min-width: 640px) 45vw, 92vw"
            />
          ))}
        </div>
      </section>

      <section aria-labelledby="steps-title" className="mt-24 sm:mt-32">
        <h2 id="steps-title" className={H2_CLASSES}>
          {t.steps.title}
        </h2>
        <NoteRows notes={copy.steps} numbered className="mt-8" />
      </section>

      <section aria-labelledby="faq-title" className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-3">
        <h2 id="faq-title" className={H2_CLASSES}>
          {t.faq.title}
        </h2>
        <FaqList items={copy.faq} className="lg:col-span-2" />
      </section>

      <section
        aria-labelledby="closing-title"
        className="mt-24 flex flex-col items-center rounded-3xl bg-surface-muted px-6 py-16 text-center sm:mt-32 sm:py-24"
      >
        <Otto pose="wave" size={144} title={t.closing.art} className="size-28 sm:size-36" />
        <h2 id="closing-title" className={cn("mt-8", SECTION_TITLE_CLASSES)}>
          {t.closing.title}
        </h2>
        <IntentLink
          href={href(PORTFOLIO_ROUTE)}
          className={buttonClasses({ size: "lg", className: "mt-8 w-full sm:w-auto" })}
        >
          {t.action}
          <ArrowRight />
        </IntentLink>
        <p className="mt-3 max-w-prose text-sm/6 text-pretty text-subtle">{copy.planNote}</p>
      </section>
    </div>
  );
}
