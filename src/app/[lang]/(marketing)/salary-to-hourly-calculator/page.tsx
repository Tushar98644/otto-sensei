import type { Metadata } from "next";
import { SalaryCalculatorTool } from "@/components/salary-calculator/salary-calculator-tool";
import { TextLink } from "@/components/site/text-link";
import { amountLabel } from "@/lib/pay/amount-copy";
import { PAY_AMOUNTS, payAmountPath } from "@/lib/pay/amounts";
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
  FramedSection,
  Frames,
  SECTION_TITLE_CLASSES,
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
        <FramedSection labelledBy="salary-common-title" className="py-10">
          <h2 id="salary-common-title" className={SECTION_TITLE_CLASSES}>
            {t.common.title}
          </h2>
          {(["hour", "year"] as const).map((period) => (
            <div key={period} className="mt-6">
              <h3 className="text-sm font-semibold text-ink">
                {period === "hour" ? t.common.hourly : t.common.yearly}
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm sm:grid-cols-4 lg:grid-cols-6">
                {PAY_AMOUNTS.filter((item) => item.period === period).map((item) => (
                  <li key={item.slug}>
                    <TextLink href={href(payAmountPath(item.slug))}>
                      {amountLabel(t.amount, item, locale)}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </FramedSection>
        <FrameGap />
      </Frames>
      <ClosingCta
        titleId="salary-calculator-end-title"
        title={t.closing.title}
        pose="read"
        art={t.closing.otto}
        href={ROUTES.dashboardJobs}
        action={t.closing.cta}
        note={t.closing.note}
        variant="ghost"
      />
    </>
  );
}
