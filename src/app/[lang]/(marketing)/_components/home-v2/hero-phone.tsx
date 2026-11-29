import type { ReactNode } from "react";
import { fmt } from "@/i18n/format";
import { rich } from "@/i18n/rich";
import { cn } from "@/lib/utils";
import s from "./hero.module.css";
import p from "./hero-panes.module.css";
import { checkRows, Fields, type HeroMessages, OttoMark } from "./hero-panes";
import { HeroTabList, HeroTabPanel, HeroTabs } from "./hero-tabs";
import { Icon, type IconName } from "./icons";
import { SAMPLE, TAB_KEYS } from "./sample";

const C = SAMPLE.companies;

function PhonePane({
  t,
  index,
  sr,
  name,
  date,
  title,
  lede,
  children,
}: {
  t: HeroMessages;
  index: number;
  sr: string;
  name: string;
  date: string;
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <HeroTabPanel index={index} className={index > 0 ? p.mv : undefined}>
      <p className="sr-only">{sr}</p>
      <div aria-hidden="true">
        <div className={p.ptTop}>
          <div className={p.brand}>
            <OttoMark />
            {name}
          </div>
          <span className={s.sample}>{t.sample.data}</span>
        </div>
        <div className={p.ptBody}>
          <div className={p.date}>{date}</div>
          <div className={p.ptH}>{title}</div>
          <p className={p.ptSub}>{rich(lede)}</p>
          {children}
        </div>
      </div>
    </HeroTabPanel>
  );
}

// Below 900px the window gives way to a phone card with its own four tabs.
export function HeroPhone({ t }: { t: HeroMessages }) {
  const { phone, today } = t;
  const todayItems: readonly { icon: IconName; title: string; note: string }[] = [
    { icon: "pin", ...phone.today.matches },
    { icon: "mail", ...phone.today.followUps },
    {
      icon: "cal",
      title: phone.today.interview.title,
      note: fmt(phone.today.interview.note, { company: C.woodgrove }),
    },
  ];
  const picks = [
    { co: C.northwind, ...t.jobs.northwind },
    { co: C.fabrikam, ...t.jobs.fabrikam },
    { co: C.tailspin, ...t.jobs.tailspin },
  ];
  return (
    <HeroTabs className={s.phone}>
      <HeroTabList
        phone
        label={t.tabs.label}
        tabs={TAB_KEYS.map((key) => ({ label: t.tabs.short[key] }))}
      />
      <div className={s.ptBezel}>
        <div className={cn(s.ptCard, s.panes)}>
          <PhonePane
            t={t}
            index={0}
            sr={phone.today.sr}
            name={t.tabs.long.today}
            date={today.date}
            title={fmt(today.hello, { name: SAMPLE.first })}
            lede={phone.today.ready}
          >
            <ul className={p.ptList}>
              {todayItems.map((item) => (
                <li key={item.icon}>
                  <span className={p.ic}>
                    <Icon name={item.icon} />
                  </span>
                  <div>
                    <b>{item.title}</b>
                    <small>{item.note}</small>
                  </div>
                  <Icon name="chev" className={p.go} />
                </li>
              ))}
            </ul>
          </PhonePane>
          <PhonePane
            t={t}
            index={1}
            sr={phone.check.sr}
            name={t.check.title}
            date={fmt(t.check.file, { file: SAMPLE.file })}
            title={phone.check.title}
            lede={phone.check.lede}
          >
            <Fields rows={checkRows(t, true)} className={p.ptF} />
          </PhonePane>
          <PhonePane
            t={t}
            index={2}
            sr={phone.jobs.sr}
            name={t.app.nav.jobs}
            date={t.jobsView.ranked}
            title={phone.jobs.title}
            lede={phone.jobs.lede}
          >
            <ul className={cn(p.fields, p.ptJ)}>
              {picks.map((job) => (
                <li key={job.co}>
                  <span className={p.co}>{job.co.charAt(0)}</span>
                  <div>
                    <b>{job.title}</b>
                    <small>
                      {job.co} · {job.why}
                    </small>
                  </div>
                </li>
              ))}
            </ul>
          </PhonePane>
          <PhonePane
            t={t}
            index={3}
            sr={fmt(phone.chrome.sr, { site: SAMPLE.site })}
            name={t.tabs.long.chrome}
            date={SAMPLE.site}
            title={t.jobs.northwind.title}
            lede={phone.chrome.lede}
          >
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
          </PhonePane>
        </div>
      </div>
    </HeroTabs>
  );
}
