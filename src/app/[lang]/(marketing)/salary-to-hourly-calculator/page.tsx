import type { Metadata } from "next";
import { SalaryCalculatorTool } from "@/components/salary-calculator/salary-calculator-tool";
import { JsonLd } from "@/components/site/json-ld";
import { ROUTES } from "@/components/site/routes";
import { BRAND } from "@/config/brand";
import { fmt } from "@/i18n/format";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { getLocale, getMessages } from "@/i18n/server";
import { appUrl } from "@/lib/env";
import { faqJsonLd, freeToolJsonLd } from "@/lib/seo/json-ld";
import { SALARY_CALCULATOR_PAGE } from "@/lib/seo-pages/pages";
import { faqEntries } from "../_components/faq-list";
import {
  ClosingCta,
  FaqSection,
  FrameGap,
  Frames,
  ToolHero,
  ToolStage,
} from "../_components/section";
import { salaryCalculatorFaq } from "./faq";

const PATH = SALARY_CALCULATOR_PAGE.path;

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMessages("salaryCalculator");
  return localizedMetadata({ title: meta.title, description: meta.description, path: PATH });
}

export default async function SalaryCalculatorPage() {
  await requirePublished(PATH);
  const t = await getMessages("salaryCalculator");
  const locale = await getLocale();
  const href = await getLocalize();
  const faq = salaryCalculatorFaq(t.faq);
  const app = {
    name: fmt(t.toolName, { brand: BRAND.name }),
    path: href(PATH),
    description: t.intro,
  };
  return (
    <>
      <JsonLd data={freeToolJsonLd(app, appUrl(), locale)} />
      <JsonLd data={faqJsonLd(faqEntries(faq), locale)} />
      <ToolHero eyebrow={t.eyebrow} title={t.title} titleEm={t.titleEm}>
        {t.intro}
      </ToolHero>
      <Frames>
        <ToolStage className="mx-auto max-w-3xl">
          <SalaryCalculatorTool t={t.tool} locale={locale} />
        </ToolStage>
        <FrameGap />
        <FaqSection id="salary-calculator-faq-title" title={t.faqTitle} items={faq} />
        <FrameGap />
      </Frames>
      <ClosingCta
        titleId="salary-calculator-end-title"
        title={t.closing.title}
        pose="read"
        art={t.closing.otto}
        href={ROUTES.studio}
        action={t.closing.cta}
        note={t.closing.note}
        variant="ghost"
      />
    </>
  );
}
