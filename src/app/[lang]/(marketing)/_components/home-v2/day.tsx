import type { CSSProperties } from "react";
import { hasProTools, PAID_PLANS, planIncludes, PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { joinList } from "../price-copy";
import { SAMPLE_DAY, type SampleDayStep } from "./close-sample";
import { HOME_ANCHORS, loadHomeContext } from "./context";
import s from "./close.module.css";
import { Icon } from "./icons";
import ui from "./ui.module.css";

const bold = (chunk: string) => <b>{chunk}</b>;

// The plans the sample day's tailoring, form filling and prep packs come with, from the plan rules.
export function dayPlans(): string[] {
  return PAID_PLANS.filter(
    (plan) => planIncludes(plan, "tailor") && planIncludes(plan, "letter") && hasProTools(plan),
  ).map((plan) => PLANS[plan].name);
}

// A day with Otto: a sample timeline of what Otto drafted and what the person sent.
export async function DaySection() {
  const [{ day: t }, { format }] = await Promise.all([getMessages("homeClose"), loadHomeContext()]);
  const time = (step: SampleDayStep) =>
    format.date(SAMPLE_DAY.date + (step.hour * 60 + step.minute) * 60_000, {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    });
  const title = (step: SampleDayStep) => {
    const words = t.steps[step.key].title;
    return step.company ? fmt(words, { company: step.company }) : words;
  };
  const date = [
    format.date(SAMPLE_DAY.date, { weekday: "long", timeZone: "UTC" }),
    format.date(SAMPLE_DAY.date, { day: "numeric", month: "long", timeZone: "UTC" }),
  ].join(" · ");
  const done = SAMPLE_DAY.next;
  const total = SAMPLE_DAY.steps.length;
  const progress = { "--w": `${Math.round((done / total) * 100)}%` } as CSSProperties;
  return (
    <section id={HOME_ANCHORS.today} aria-labelledby="day-title" className={ui.row}>
      <div className={ui.fr}>
        <div className={cn(ui.gc, ui.intro)}>
          <span className={ui.eyebrow}>
            <Icon name="today" />
            {t.eyebrow}
          </span>
          <h2 id="day-title" className={ui.h2}>
            {t.title} <span className={ui.dim}>{t.dim}</span>
          </h2>
          <p className={ui.lead}>{rich(t.lead, { b: bold })}</p>
        </div>
      </div>
      <div className={ui.fr}>
        <div className={ui.cards}>
          <article className={cn(ui.card, ui.s12, ui.tMint, s.dayCard)}>
            <div className={cn(ui.pnl, s.kDay)}>
              <span className={ui.smp}>{t.sample}</span>
              <ol className={s.dl}>
                {SAMPLE_DAY.steps.map((step, index) => {
                  const next = index === SAMPLE_DAY.next;
                  return (
                    <li key={step.key} className={next ? s.nx : undefined}>
                      {next ? (
                        <span aria-hidden="true" className={s.nowM}>
                          {t.now}
                        </span>
                      ) : null}
                      <span className={s.dt}>{time(step)}</span>
                      <i aria-hidden="true" className={s.dd} />
                      <div className={cn(ui.ui2, s.dc)}>
                        <b>{title(step)}</b>
                        <span className={s.dcText}>{t.steps[step.key].text}</span>
                        <span className={cn(ui.sp, next ? ui.sch : ui.ok, s.dcPill)}>
                          <Icon name={next ? "cal" : "check"} />
                          {next ? t.next : t.done}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <span aria-hidden="true" className={s.nowl}>
                <b>{t.now}</b>
              </span>
            </div>
            <div className={cn(ui.cb, s.dayCb)}>
              <div className={cn(ui.kh, s.dayKh)}>
                <span className={ui.kb}>
                  <Icon name="today" />
                </span>
                <span className={ui.km}>{date}</span>
                <div className={s.dprog}>
                  <span>
                    {rich(
                      t.progress,
                      { b: (chunk) => <b className={ui.num}>{chunk}</b> },
                      {
                        done: format.number(done),
                        total: format.number(total),
                      },
                    )}
                  </span>
                  <div aria-hidden="true" className={s.bar}>
                    <i style={progress} />
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
      <div className={ui.fr}>
        <p className={ui.capr}>{fmt(t.caption, { plans: joinList(format, dayPlans(), "and") })}</p>
      </div>
      <div aria-hidden="true" className={cn(ui.fr, ui.gap, ui.hatch, ui.xr)} />
    </section>
  );
}
