import type { ReactNode } from "react";
import { fmt } from "@/i18n/format";
import { rich } from "@/i18n/rich";
import { cn } from "@/lib/utils";
import type { HomeContext } from "./context";
import s from "./hero.module.css";
import p from "./hero-panes.module.css";
import {
  CheckCols,
  CheckSays,
  Fields,
  FixFirst,
  type HeroMessages,
  HomeHead,
  JobList,
  jobsLine,
  OttoMark,
  UpNext,
} from "./hero-panes";
import { HeroTabList, HeroTabPanel, HeroTabs } from "./hero-tabs";
import { SAMPLE, TAB_KEYS } from "./sample";

const C = SAMPLE.companies;

// The app's phone tab bar, first four pages.
const PHONE_NAV = ["home", "resumes", "jobs", "applications"] as const;

function PhonePane({
  t,
  index,
  sr,
  on,
  children,
}: {
  t: HeroMessages;
  index: number;
  sr: string;
  on?: (typeof PHONE_NAV)[number];
  children: ReactNode;
}) {
  return (
    <HeroTabPanel index={index}>
      <p className="sr-only">{sr}</p>
      <div className={p.ptScreen} aria-hidden="true">
        <div className={p.ptTop}>
          <div className={p.brand}>
            <OttoMark className={p.brandMark} />
            {SAMPLE.brand}
          </div>
          <span className={s.sample}>{t.sample.data}</span>
        </div>
        {on ? (
          <div className={p.ptNav}>
            {PHONE_NAV.map((key) => (
              <span key={key} className={cn(key === on && p.on)}>
                {t.app.nav[key]}
              </span>
            ))}
          </div>
        ) : null}
        <div className={p.ptBody}>{children}</div>
      </div>
    </HeroTabPanel>
  );
}

// Below 900px the window gives way to a phone card with its own four tabs: the same pages, as the app draws them on a phone.
export function HeroPhone({
  t,
  ctx,
}: {
  t: HeroMessages;
  ctx: Pick<HomeContext, "openJobs" | "jobsUpdated">;
}) {
  const { phone, check, jobsView } = t;
  return (
    <HeroTabs className={s.phone}>
      <HeroTabList
        phone
        label={t.tabs.label}
        tabs={TAB_KEYS.map((key) => ({ label: t.tabs.short[key] }))}
      />
      <div className={s.ptBezel}>
        <div className={cn(s.ptCard, s.panes)}>
          <PhonePane t={t} index={0} sr={phone.home.sr} on="home">
            <HomeHead t={t} />
            <UpNext t={t} />
          </PhonePane>
          <PhonePane t={t} index={1} sr={phone.check.sr}>
            <div className={p.ptStep}>
              {check.stepOf} · <b>{check.steps.review}</b>
            </div>
            <CheckSays t={t} />
            <FixFirst t={t} />
            <CheckCols t={t} />
          </PhonePane>
          <PhonePane t={t} index={2} sr={phone.jobs.sr} on="jobs">
            <div className={p.eyebrow}>
              {jobsView.eyebrow} · {jobsLine(t, ctx)}
            </div>
            <div className={p.h1}>{jobsView.title}</div>
            <JobList t={t} />
          </PhonePane>
          <PhonePane t={t} index={3} sr={fmt(phone.chrome.sr, { site: SAMPLE.site })}>
            <div className={p.eyebrow}>{SAMPLE.site}</div>
            <div className={p.ptH}>{t.jobs.northwind.title}</div>
            <p className={p.ptSub}>{rich(phone.chrome.lede)}</p>
            <Fields
              className={p.ptF}
              rows={[
                { label: t.chrome.fields.name, value: SAMPLE.person, state: "ok" },
                { label: t.chrome.fields.resume, value: SAMPLE.file, state: "ok" },
                {
                  label: fmt(phone.chrome.why, { company: C.northwind }),
                  value: phone.chrome.saved,
                  state: "ok",
                },
                { label: t.chrome.steps.visa, value: t.chrome.needs, state: "you" },
              ]}
            />
            <div className={p.opNote}>{rich(t.chrome.never)}</div>
          </PhonePane>
        </div>
      </div>
    </HeroTabs>
  );
}
