import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SalaryCalculatorTool } from "@/components/salary-calculator/salary-calculator-tool";
import { JsonLd } from "@/components/site/json-ld";
import { ROUTES } from "@/components/site/routes";
import { TextLink } from "@/components/site/text-link";
import k from "@/components/site-v2/kit.module.css";
import { fmt } from "@/i18n/format";
import { getLocalize, localizedMetadata, requirePublished } from "@/i18n/publish";
import { getFormat, getLocale, getMessages } from "@/i18n/server";
import { amountLabel, amountMeta, HOURLY_ANSWER, money, scheduleFor } from "@/lib/pay/amount-copy";
import {
  PAY_AMOUNTS,
  WEEKLY_HOURS,
  nearbyAmounts,
  payAmountBySlug,
  payAmountPath,
  type PayAmount,
} from "@/lib/pay/amounts";
import { PAY_PERIODS, payIn } from "@/lib/pay/convert";
import { faqJsonLd } from "@/lib/seo/json-ld";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { type FaqItem, faqEntries } from "../../_components/faq-list";
import {
  ClosingCta,
  FaqSection,
  FrameGap,
  FramedSection,
  Frames,
  SECTION_TITLE_CLASSES,
  ToolStage,
} from "../../_components/section";

export const dynamicParams = false;

export function generateStaticParams(): { amount: string }[] {
  return PAY_AMOUNTS.map(({ slug }) => ({ amount: slug }));
}

type Props = { params: Promise<{ amount: string }> };

async function amountFor(params: Props["params"]): Promise<PayAmount> {
  const { amount } = await params;
  return payAmountBySlug(amount) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await amountFor(params);
  const t = await getMessages("salaryCalculator");
  const locale = await getLocale();
  const { title, description } = amountMeta(t.amount, item, locale);
  return localizedMetadata({ title, description, path: payAmountPath(item.slug) });
}

const ROW = "flex items-baseline justify-between gap-4 border-b border-border py-2.5";

export default async function PayAmountPage({ params }: Props) {
  await requirePublished(SEO_PATHS.salaryCalculator);
  const item = await amountFor(params);
  const t = await getMessages("salaryCalculator");
  const locale = await getLocale();
  const format = await getFormat();
  const href = await getLocalize();
  const words = t.amount;
  const meta = amountMeta(words, item, locale);
  const schedule = scheduleFor(locale);
  const pay = payIn(item.amount, item.period, schedule);
  const hourPage = item.period === "hour";
  const payAt = (hours: number) =>
    payIn(item.amount, item.period, { ...schedule, hoursPerWeek: hours });
  const atHours = (hours: number) =>
    hourPage ? money(payAt(hours).year, locale, false) : money(payAt(hours).hour, locale, true);
  // The table answers what this language asks first: a month where pay is quoted by the month.
  const byMonth = hourPage && HOURLY_ANSWER[locale] === "month";
  const partTime = 30;
  const values = { amount: money(item.amount, locale) };
  const faq: FaqItem[] = [
    { question: words.faq.tax.question, answer: words.faq.tax.answer },
    {
      question: fmt(
        hourPage ? words.faq.partTime.questionHour : words.faq.partTime.questionYear,
        values,
      ),
      answer: fmt(words.faq.partTime.answer, {
        hours: format.number(partTime),
        answer: atHours(partTime),
      }),
    },
    {
      question: words.faq.month.question,
      answer: fmt(words.faq.month.answer, { answer: money(pay.month, locale, false) }),
    },
  ];
  return (
    <>
      <JsonLd data={faqJsonLd(faqEntries(faq), locale)} />
      <header className={cn("container-page", k.hero, k.heroCenter, "py-12")}>
        <p className={k.eyebrow}>{t.eyebrow}</p>
        <h1 className={cn(k.h1, "max-w-4xl")}>{meta.title}</h1>
        <p className={cn(k.lead, "max-w-160 font-semibold text-ink")}>{meta.answer}</p>
        <p className="text-sm text-muted">{words.basis}</p>
      </header>
      <Frames>
        <FramedSection labelledBy="pay-periods-title" className="grid gap-10 py-10 md:grid-cols-2">
          <div>
            <h2 id="pay-periods-title" className={SECTION_TITLE_CLASSES}>
              {words.periodsTitle}
            </h2>
            <dl className="mt-6">
              {PAY_PERIODS.map((period) => (
                <div key={period} className={ROW}>
                  <dt className="text-muted">{t.tool.result.rows[period]}</dt>
                  <dd className="font-semibold text-ink tabular-nums">
                    {money(pay[period], locale, period === "hour")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={SECTION_TITLE_CLASSES}>{words.hoursTitle}</h2>
            <table className="mt-6 w-full text-left">
              <thead>
                <tr className="text-sm text-muted">
                  <th className="py-2 font-normal">{words.hoursHead}</th>
                  <th className="py-2 text-right font-normal">
                    {byMonth ? words.hoursMonth : hourPage ? words.hoursHour : words.hoursYear}
                  </th>
                </tr>
              </thead>
              <tbody>
                {WEEKLY_HOURS.map((hours) => (
                  <tr key={hours} className="border-b border-border">
                    <td className="py-2.5 text-muted">{format.number(hours)}</td>
                    <td className="py-2.5 text-right font-semibold text-ink tabular-nums">
                      {byMonth ? money(payAt(hours).month, locale, false) : atHours(hours)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FramedSection>
        <FrameGap />
        <ToolStage className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-lg font-semibold text-ink">{words.calcTitle}</h2>
          <SalaryCalculatorTool
            t={t.tool}
            locale={locale}
            initial={{
              amount: format.number(item.amount),
              period: item.period,
              hoursPerWeek: schedule.hoursPerWeek,
            }}
          />
        </ToolStage>
        <FrameGap />
        <FaqSection id="pay-amount-faq-title" title={t.faqTitle} items={faq} />
        <FrameGap />
        <FramedSection labelledBy="pay-nearby-title" className="py-10">
          <h2 id="pay-nearby-title" className={SECTION_TITLE_CLASSES}>
            {words.nearbyTitle}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {nearbyAmounts(item).map((other) => (
              <li key={other.slug}>
                <TextLink href={href(payAmountPath(other.slug))}>
                  {amountLabel(words, other, locale)}
                </TextLink>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <TextLink href={href(SEO_PATHS.salaryCalculator)}>{words.back}</TextLink>
          </p>
        </FramedSection>
        <FrameGap />
      </Frames>
      <ClosingCta
        titleId="pay-amount-end-title"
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
