import type { Metadata } from "next";
import { ROUTES } from "@/components/site/routes";
import k from "@/components/site-v2/kit.module.css";
import { fmt } from "@/i18n/format";
import { getLocalize, localizedMetadata } from "@/i18n/publish";
import { getFormat, getLocale, getMessages } from "@/i18n/server";
import { ATS_GUIDES, atsGuide, generalAdvice, topTip } from "@/lib/seo-pages/ats";
import { atsTranslation } from "@/lib/seo-pages/locales";
import { ATS_INDEX_PAGE } from "@/lib/seo-pages/pages";
import { atsPath } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { displayItalic } from "../_components/display-italic";
import { atsIndexMeta, seoRelated } from "../_components/seo-copy";
import {
  Band,
  Breadcrumbs,
  CheckCta,
  H2_CLASSES,
  H3_CLASSES,
  INTRO_CLASSES,
  LinkCards,
  PAGE_CLASSES,
  PageIntro,
  RelatedLinks,
  TEXT_CLASSES,
} from "./_components/guide-parts";

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(atsIndexMeta(await getMessages("ats"), await getFormat()));
}

export default async function AtsGuidesPage() {
  const locale = await getLocale();
  const format = await getFormat();
  const href = await getLocalize();
  const t = await getMessages("ats");
  const product = await getMessages("product");
  const seo = await getMessages("seo");
  const translation = await atsTranslation(locale);
  const cards = ATS_GUIDES.map((english) => {
    const guide = translation ? atsGuide(english.id, translation, t.topics.titles) : english;
    const tip = translation
      ? topTip(english, { notes: guide.notes, screeningTip: translation.screeningTip })
      : topTip(english);
    return {
      href: href(atsPath(guide.id)),
      title: guide.name,
      text: tip,
      meta:
        guide.notes.length > 1
          ? fmt(t.index.notes, { count: format.number(guide.notes.length) })
          : undefined,
    };
  });
  return (
    <div className={PAGE_CLASSES}>
      <Breadcrumbs
        language={locale}
        label={product.common.breadcrumb}
        crumbs={[
          { name: product.common.home, path: href(ROUTES.home) },
          { name: t.crumb, path: href(ATS_INDEX_PAGE.path) },
        ]}
      />
      <PageIntro
        eyebrow={t.index.eyebrow}
        title={
          <>
            {t.index.title} <em className={displayItalic.className}>{t.index.titleEm}</em>
          </>
        }
      >
        <p>{fmt(t.index.intro, { count: format.number(ATS_GUIDES.length) })}</p>
      </PageIntro>

      <section aria-labelledby="systems-title" className="mt-12 sm:mt-16">
        <h2 id="systems-title" className="sr-only">
          {t.index.systems}
        </h2>
        <LinkCards cards={cards} />
      </section>

      <Band />

      <section aria-labelledby="general-title" className="max-w-3xl">
        <h2 id="general-title" className={H2_CLASSES}>
          {t.index.generalTitle}
        </h2>
        <p className={INTRO_CLASSES}>{t.index.generalIntro}</p>
        <ul role="list" className={cn(k.rows, "mt-8")}>
          {generalAdvice(translation).map((tip) => (
            <li key={tip.title} className="flex flex-col gap-2 py-6">
              <h3 className={H3_CLASSES}>{tip.title}</h3>
              <p className={TEXT_CLASSES}>{tip.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <CheckCta
        className="mt-24 sm:mt-32"
        title={seo.checkCta.title}
        labels={product.common.checkButtons}
        href={href}
      >
        {seo.checkCta.text}
      </CheckCta>

      <RelatedLinks
        className="mt-24 sm:mt-32"
        title={product.common.keepReading}
        links={await seoRelated(product, seo, format, href, ["templates", "compare", "pricing"])}
      />
    </div>
  );
}
