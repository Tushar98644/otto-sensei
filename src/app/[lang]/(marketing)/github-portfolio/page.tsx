import type { Metadata } from "next";
import { PORTFOLIO_ROUTE } from "@/components/portfolio/route";
import { IntentLink } from "@/components/site/intent-link";
import { JsonLd } from "@/components/site/json-ld";
import { ROUTES } from "@/components/site/routes";
import { siteButton } from "@/components/site-v2/button";
import { Icon } from "@/components/site-v2/icons";
import k from "@/components/site-v2/kit.module.css";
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
import { faqEntries } from "../_components/faq-list";
import { NoteRows } from "../_components/note-rows";
import { priceCopy } from "../_components/price-copy";
import { ClosingCta, FaqSection, FrameGap, FramedSection, Frames } from "../_components/section";
import {
  Breadcrumbs,
  H2_CLASSES,
  HERO_ACTIONS_CLASSES,
  HERO_BUTTONS_CLASSES,
  HERO_NOTE_CLASSES,
  PageIntro,
} from "../ats/_components/guide-parts";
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

function Actions({ t, href, note }: { t: GitHubPortfolioMessages; href: Localize; note: string }) {
  return (
    <div className={HERO_ACTIONS_CLASSES}>
      <div className={HERO_BUTTONS_CLASSES}>
        <IntentLink
          href={href(PORTFOLIO_ROUTE)}
          className={siteButton({ size: "lg", className: "w-full sm:w-auto" })}
        >
          {t.action}
          <Icon name="arrow" />
        </IntentLink>
        <IntentLink
          href={href(ROUTES.pricing)}
          className={siteButton({ variant: "ghost", size: "lg", className: "w-full sm:w-auto" })}
        >
          {fmt(t.seePlan, { pro: PLANS.pro.name })}
        </IntentLink>
      </div>
      <p className={HERO_NOTE_CLASSES}>{note}</p>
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
    <>
      <JsonLd data={faqJsonLd(faqEntries(copy.faq), language)} />
      <div className="container-page pt-8 pb-16 sm:pt-12 sm:pb-20">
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
        <Actions t={t} href={href} note={copy.planNote} />
      </div>

      <Frames>
        <FrameGap top />
        <FramedSection labelledBy="reads-title">
          <h2 id="reads-title" className={H2_CLASSES}>
            {t.reads.title}
          </h2>
          <NoteRows notes={copy.reads} className="mt-8" />
        </FramedSection>
        <FrameGap />
        <FramedSection labelledBy="designs-title">
          <h2 id="designs-title" className={H2_CLASSES}>
            {copy.designsTitle}
          </h2>
          <p className={cn(k.lead, "mt-5 max-w-2xl")}>{t.designs.intro}</p>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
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
        </FramedSection>
        <FrameGap />
        <FramedSection labelledBy="steps-title">
          <h2 id="steps-title" className={H2_CLASSES}>
            {t.steps.title}
          </h2>
          <NoteRows notes={copy.steps} numbered className="mt-8" />
        </FramedSection>
        <FrameGap />
        <FaqSection
          id="faq-title"
          title={t.faq.title}
          items={copy.faq}
          titleClassName={H2_CLASSES}
        />
        <FrameGap />
      </Frames>

      <ClosingCta
        titleId="closing-title"
        title={t.closing.title}
        pose="wave"
        art={t.closing.art}
        href={href(PORTFOLIO_ROUTE)}
        action={t.action}
        note={copy.planNote}
      />
    </>
  );
}
