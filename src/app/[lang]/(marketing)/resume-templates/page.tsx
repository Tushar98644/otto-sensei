import type { Metadata } from "next";
import { FormatImage } from "@/components/formats/format-image";
import { OttoNote } from "@/components/mascot/otto-note";
import { JsonLd } from "@/components/site/json-ld";
import { ROUTES } from "@/components/site/routes";
import k from "@/components/site-v2/kit.module.css";
import { PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { getLocalize, localizedMetadata } from "@/i18n/publish";
import { getFormat, getLocale, getMessages } from "@/i18n/server";
import { appUrl } from "@/lib/env";
import { isProTemplate, TEMPLATE_LIST } from "@/lib/pdf/templates";
import { TEMPLATE_IDS } from "@/lib/resume/schema";
import { faqJsonLd } from "@/lib/seo/json-ld";
import { templateListJsonLd } from "@/lib/seo-pages/json-ld";
import { RESUME_TEMPLATES_PAGE } from "@/lib/seo-pages/pages";
import { cn } from "@/lib/utils";
import { displayItalic } from "../_components/display-italic";
import { FaqList, faqEntries } from "../_components/faq-list";
import { freeFormats } from "../_components/product-copy";
import { seoRelated, templatesMeta } from "../_components/seo-copy";
import {
  Band,
  Breadcrumbs,
  CheckCta,
  H2_CLASSES,
  H3_CLASSES,
  PAGE_CLASSES,
  PageIntro,
  RelatedLinks,
  TEXT_CLASSES,
} from "../ats/_components/guide-parts";
import { formatInfo, proCount, templatesContent } from "./content";
import {
  FormatPreviewHost,
  type PreviewFormat,
  PreviewFormatButton,
  UseFormatButton,
} from "./use-format-button";

export async function generateMetadata(): Promise<Metadata> {
  return localizedMetadata(templatesMeta(await getMessages("resumeTemplates"), await getFormat()));
}

// The drawn widths: three columns of at most 20rem, two of half the page, one of the page less its padding.
const IMAGE_SIZES =
  "(min-width: 1344px) 20rem, (min-width: 1024px) calc(33vw - 8.5rem), (min-width: 640px) calc(50vw - 9.125rem), calc(100vw - 7.125rem)";

export default async function ResumeTemplatesPage() {
  const locale = await getLocale();
  const format = await getFormat();
  const href = await getLocalize();
  const t = await getMessages("resumeTemplates");
  const product = await getMessages("product");
  const seo = await getMessages("seo");
  const { templates } = await getMessages("formats");
  const { pro } = await getMessages("app");
  const content = templatesContent(t, format, href);
  const formats: readonly PreviewFormat[] = TEMPLATE_LIST.map((info) => ({
    info: formatInfo(t, info),
    pro: isProTemplate(info.id),
    description: templates[info.id].description,
  }));
  const labels = {
    preview: t.preview,
    use: t.use,
    close: t.close,
    imageAlt: t.imageAlt,
    pro: pro.comesWith,
  };
  return (
    <div className={PAGE_CLASSES}>
      <JsonLd
        data={templateListJsonLd(
          formats.map(({ info, pro }) => ({ info, free: !pro })),
          href(RESUME_TEMPLATES_PAGE.path),
          appUrl(),
          t.listName,
          locale,
        )}
      />
      <JsonLd data={faqJsonLd(faqEntries(content.faq), locale)} />
      <Breadcrumbs
        language={locale}
        label={product.common.breadcrumb}
        crumbs={[
          { name: product.common.home, path: href(ROUTES.home) },
          { name: t.crumb, path: href(RESUME_TEMPLATES_PAGE.path) },
        ]}
      />
      <PageIntro
        eyebrow={t.eyebrow}
        title={
          <>
            {fmt(t.title, { count: format.number(TEMPLATE_IDS.length) })}{" "}
            <em className={displayItalic.className}>{t.titleEm}</em>
          </>
        }
      >
        <p>
          {fmt(t.intro, {
            freeFormats: freeFormats(format),
            proCount: format.number(proCount),
            pro: PLANS.pro.name,
          })}
        </p>
      </PageIntro>
      <OttoNote live={false} message={t.tip} className="mt-8 max-w-2xl" />

      <section aria-labelledby="formats-title" className="mt-12 sm:mt-16">
        <h2 id="formats-title" className="sr-only">
          {t.formatsTitle}
        </h2>
        <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {formats.map(({ info, pro }) => {
            const titleId = `format-${info.id}`;
            return (
              <li key={info.id} id={info.id} className="flex scroll-mt-24">
                <article aria-labelledby={titleId} className={cn(k.card, "group w-full")}>
                  <div className={cn(k.cb, "flex-none gap-2 pb-5")}>
                    <p className={k.km}>{pro ? PLANS.pro.name : PLANS.free.name}</p>
                    <h3 id={titleId} className={k.ct}>
                      {info.name}
                    </h3>
                  </div>
                  <PreviewFormatButton id={info.id} name={info.name} label={t.preview}>
                    <span className={cn(k.pnl, "block h-56 overflow-hidden px-6 pt-6")}>
                      <FormatImage
                        info={info}
                        sizes={IMAGE_SIZES}
                        loading="lazy"
                        alt={fmt(t.imageAlt, { name: info.name })}
                        className="shadow-page transition-[translate,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-page-lift"
                      />
                    </span>
                  </PreviewFormatButton>
                  <div className={cn(k.cb, "gap-2")}>
                    <p className="text-[15px]/6 font-medium text-pretty text-ink">{info.bestFor}</p>
                    <p className={k.cbd}>{info.description}</p>
                    <div className="mt-auto flex pt-4">
                      <UseFormatButton id={info.id} name={info.name} label={t.use} />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <FormatPreviewHost formats={formats} labels={labels} />
      </section>

      <Band />

      <section aria-labelledby="common-title">
        <h2 id="common-title" className={H2_CLASSES}>
          {t.commonTitle}
        </h2>
        <ul role="list" className={cn(k.rows, "mt-8")}>
          {content.common.map(({ title, text }) => (
            <li key={title} className="grid gap-2 py-6 sm:grid-cols-2 sm:gap-8">
              <h3 className={H3_CLASSES}>{title}</h3>
              <p className={TEXT_CLASSES}>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="templates-faq-title"
        className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-3"
      >
        <h2 id="templates-faq-title" className={H2_CLASSES}>
          {product.common.questions}
        </h2>
        <FaqList items={content.faq} className="lg:col-span-2" />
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
        links={await seoRelated(product, seo, format, href, ["ats", "compare", "pricing"])}
      />
    </div>
  );
}
