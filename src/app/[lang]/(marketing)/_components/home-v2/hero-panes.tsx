import type { CSSProperties } from "react";
import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { rich } from "@/i18n/rich";
import { cn } from "@/lib/utils";
import type { HomeContext } from "./context";
import p from "./hero-panes.module.css";
import { Cursor, Icon, type IconName, MapBase } from "./icons";
import { OTTO_MARK, SAMPLE } from "./sample";
import ui from "./ui.module.css";

export type HeroMessages = Messages["homeHero"];

const C = SAMPLE.companies;

// The mark is a 1 KB SVG drawn several times, so one cached file beats inlining it.
export function OttoMark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a tiny static SVG; next/image adds nothing here
    <img
      src={OTTO_MARK}
      alt=""
      width={22}
      height={22}
      decoding="async"
      className={cn(p.mark, className)}
    />
  );
}

type FieldState = "ok" | "warn" | "you";

export type FieldRow = { label: string; value: string; state: FieldState };

const STATE_CLASS: Record<FieldState, string | undefined> = {
  ok: p.ok,
  warn: p.warn,
  you: p.you,
};

export function Status({ state }: { state: FieldState }) {
  return (
    <span className={cn(p.st, STATE_CLASS[state])}>
      <Icon name={state === "ok" ? "check" : "alert"} />
    </span>
  );
}

export function Fields({ rows, className }: { rows: readonly FieldRow[]; className?: string }) {
  return (
    <ul className={cn(p.fields, className)}>
      {rows.map((row) => (
        <li key={row.label} className={cn(row.state === "warn" && p.w, row.state === "you" && p.x)}>
          <Status state={row.state} />
          {row.label}
          <span className={p.r}>{row.value}</span>
        </li>
      ))}
    </ul>
  );
}

export function MatchPill({ t, strong }: { t: HeroMessages; strong: boolean }) {
  return (
    <span className={cn(ui.pill, strong ? ui.pGreen : ui.pGrey, p.pill, strong && p.strong)}>
      {strong ? t.match.strong : t.match.good}
    </span>
  );
}

const NAV: readonly (readonly [keyof HeroMessages["app"]["nav"], IconName])[] = [
  ["today", "today"],
  ["jobs", "pin"],
  ["resumes", "file"],
  ["applications", "board"],
  ["prep", "mic"],
  ["letters", "pen"],
];

function AppSide({ t, on }: { t: HeroMessages; on: keyof HeroMessages["app"]["nav"] }) {
  return (
    <div className={p.side}>
      <div className={p.brand}>
        <OttoMark />
        {SAMPLE.brand}
      </div>
      <div className={p.search}>
        <Icon name="search" />
        {t.app.search}
        <span className={cn(ui.kbd, p.kbd)}>⌘K</span>
      </div>
      {NAV.map(([key, icon]) => (
        <span key={key} className={cn(p.navI, key === on && p.on)}>
          <Icon name={icon} />
          {t.app.nav[key]}
          {key === "today" ? <span className={p.count}>6</span> : null}
        </span>
      ))}
      <div className={p.sideFoot}>
        <div className={p.me}>
          <span className={p.avatar}>{SAMPLE.initials}</span>
          <div>
            {SAMPLE.person}
            <small>{t.app.plan}</small>
          </div>
        </div>
      </div>
    </div>
  );
}

function Head({ date, title, lede }: { date: string; title: string; lede: string }) {
  return (
    <div>
      <div className={p.date}>{date}</div>
      <div className={p.title}>{title}</div>
      <div className={p.lede}>{rich(lede)}</div>
    </div>
  );
}

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export function TodayPane({ t }: { t: HeroMessages }) {
  const { today, jobs } = t;
  const stats = [
    { icon: "pin", ...today.stats.matches, value: "6" },
    { icon: "file", ...today.stats.review, value: "3" },
    { icon: "mail", ...today.stats.followUps, value: "2" },
    {
      icon: "cal",
      label: today.stats.interview.label,
      value: today.stats.interview.time,
      note: C.woodgrove,
    },
  ] as const;
  const rows = [
    { co: C.northwind, title: jobs.northwind.title, place: jobs.northwind.place, strong: true },
    { co: C.fabrikam, title: jobs.fabrikam.long, place: jobs.fabrikam.place, strong: true },
    { co: C.tailspin, title: jobs.tailspin.title, place: jobs.tailspin.place, strong: false },
  ];
  return (
    <>
      <p className="sr-only">{today.sr}</p>
      <div className={p.app} aria-hidden="true">
        <AppSide t={t} on="today" />
        <div className={p.main}>
          <div className={p.head}>
            <Head
              date={today.date}
              title={fmt(today.hello, { name: SAMPLE.first })}
              lede={today.ready}
            />
          </div>
          <div className={p.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={p.stat}>
                <div className={p.statL}>
                  <Icon name={stat.icon} />
                  {stat.label}
                </div>
                <div className={p.statV}>
                  {stat.value}
                  <small>{stat.note}</small>
                </div>
              </div>
            ))}
          </div>
          <div className={p.grid}>
            <div className={p.panel}>
              <div className={p.panelH}>
                <div>
                  <b>{today.top.title}</b>
                  <span className={p.note}>{today.top.note}</span>
                </div>
                <span className={p.more}>
                  {today.top.all}
                  <Icon name="arrow" />
                </span>
              </div>
              {rows.map((row, index) => (
                <div key={row.co} className={p.job}>
                  <span className={p.co}>{row.co.charAt(0)}</span>
                  <div>
                    <div className={p.jobT}>
                      {row.title}
                      <MatchPill t={t} strong={row.strong} />
                    </div>
                    <div className={p.jobM}>
                      {row.co} · {row.place}
                    </div>
                  </div>
                  <div className={p.jobA}>
                    <span className={cn(ui.abtn, index === 0 && ui.pri)}>{today.review}</span>
                    {index === 0 ? <Cursor className={p.cursor} /> : null}
                  </div>
                </div>
              ))}
            </div>
            <div className={p.panel}>
              <div className={p.panelH}>
                <b>{today.map.title}</b>
                <span className={ui.abtn}>{today.map.open}</span>
              </div>
              <div className={p.mapWrap}>
                <svg className={p.map} viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
                  <MapBase />
                  {(
                    [
                      [186, 92, 1, 0.5],
                      [300, 118, 3, 0.62],
                      [96, 150, 2, 0.74],
                    ] as const
                  ).map(([x, y, rank, d]) => (
                    <g key={rank} className={p.pin} style={delay(d)}>
                      <circle cx={x} cy={y} r="12" className={p.pinTop} />
                      <text x={x} y={y + 4} className={p.pinN}>
                        {rank}
                      </text>
                    </g>
                  ))}
                  {(
                    [
                      [248, 58, 0.86],
                      [350, 176, 0.92],
                      [150, 208, 0.98],
                    ] as const
                  ).map(([x, y, d]) => (
                    <circle
                      key={x}
                      cx={x}
                      cy={y}
                      r="6.5"
                      className={cn(p.pin, p.pinNew)}
                      style={delay(d)}
                    />
                  ))}
                  {(
                    [
                      [62, 92],
                      [330, 40],
                      [232, 232],
                    ] as const
                  ).map(([x, y]) => (
                    <circle key={x} cx={x} cy={y} r="5" className={p.pinSaved} />
                  ))}
                </svg>
              </div>
              <div className={p.legend}>
                <span>
                  <i className={p.kTop} />
                  {today.map.top}
                </span>
                <span>
                  <i className={p.kNew} />
                  {today.map.fresh}
                </span>
                <span>
                  <i />
                  {today.map.saved}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Paper({ t }: { t: HeroMessages }) {
  const { zones } = t.check;
  const bar = (width?: string) => <div className={p.pb} style={width ? { width } : undefined} />;
  return (
    <div className={p.paper}>
      <div className={p.zone}>
        <span className={p.zoneL}>{zones.name}</span>
        <div className={cn(p.pb, p.n)} />
        {bar("72%")}
      </div>
      <div className={p.zone}>
        <span className={p.zoneL}>{zones.work}</span>
        <div className={cn(p.pb, p.h)} />
        {bar()}
        {bar("88%")}
        {bar("64%")}
        {bar()}
        {bar("78%")}
      </div>
      <div className={cn(p.zone, p.meh)}>
        <span className={p.zoneL}>{zones.dates}</span>
        {bar("46%")}
        {bar("38%")}
      </div>
      <div className={cn(p.zone, p.bad)}>
        <span className={p.zoneL}>{zones.table}</span>
        <div className={cn(p.pb, p.h)} />
        <div className={p.tbl}>
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className={cn(p.pb, p.h)} />
      {bar("70%")}
      <div className={p.scanline} />
    </div>
  );
}

// The resume check's five rows; short values fit the phone.
export function checkRows(t: HeroMessages, short = false): FieldRow[] {
  const f = t.check.fields;
  return [
    { ...f.contact, state: "ok" },
    { ...f.work, state: "ok" },
    { ...f.titles, state: "ok" },
    { label: f.dates.label, value: short ? f.dates.short : f.dates.value, state: "warn" },
    { label: f.skills.label, value: short ? f.skills.short : f.skills.value, state: "warn" },
  ];
}

export function CheckPane({ t }: { t: HeroMessages }) {
  const { check } = t;
  const fix = check.lineFix;
  return (
    <>
      <p className="sr-only">{check.sr}</p>
      <div className={p.app} aria-hidden="true">
        <AppSide t={t} on="resumes" />
        <div className={p.main}>
          <div className={p.head}>
            <Head
              date={fmt(check.file, { file: SAMPLE.file })}
              title={check.title}
              lede={check.lede}
            />
            <div className={p.acts}>
              <span className={ui.abtn}>{check.keep}</span>
              <span className={cn(ui.abtn, ui.pri)}>
                {check.fix}
                <Icon name="arrow" />
              </span>
            </div>
          </div>
          <div className={p.ck}>
            <Paper t={t} />
            <div className={p.ckR}>
              <div className={p.panel}>
                <div className={p.panelH}>
                  <b>{check.reads}</b>
                  <span className={cn(ui.pill, ui.pGrey, p.pill)}>{t.sample.tag}</span>
                </div>
                <Fields rows={checkRows(t)} className={p.ckf} />
              </div>
              <div className={p.panel}>
                <div className={p.panelH}>
                  <div>
                    <b>{fix.title}</b>
                    <span className={p.note}>{fix.section}</span>
                  </div>
                  <span className={cn(ui.abtn, ui.pri)}>{fix.use}</span>
                </div>
                <div className={p.lfmB}>
                  <div className={p.lfRow}>
                    <span className={p.lfK}>{fix.before}</span>
                    <span>
                      <s>{fix.old}</s>
                    </span>
                  </div>
                  <div className={p.lfRow}>
                    <span className={cn(p.lfK, p.g)}>{fix.after}</span>
                    <span>
                      {rich(fix.fixed, { b: (chunk) => <span className={p.ask}>{chunk}</span> })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// "117,000+ open jobs · updated 29 Nov 2026" from the live job list; leaves out what isn't known.
export function jobsLine(t: HeroMessages, ctx: Pick<HomeContext, "openJobs" | "jobsUpdated">) {
  const parts = [
    ctx.openJobs ? fmt(t.jobsView.open, { count: ctx.openJobs }) : null,
    ctx.jobsUpdated ? fmt(t.jobsView.updated, { date: ctx.jobsUpdated }) : null,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(" · ") : t.jobsView.ranked;
}

const MAP_PINS = [
  { kind: "saved", left: "14%", top: "16%" },
  { kind: "fresh", left: "84%", top: "14%" },
  { kind: "top", left: "46%", top: "46%", rank: 1 },
  { kind: "saved", left: "90%", top: "56%" },
  { kind: "fresh", left: "20%", top: "64%" },
  { kind: "top", left: "70%", top: "70%", rank: 2 },
  { kind: "top", left: "32%", top: "84%", rank: 3 },
  { kind: "fresh", left: "62%", top: "90%" },
] as const;

const PIN_CLASS = { saved: p.saved, fresh: p.fresh, top: p.top };

export function JobsPane({
  t,
  ctx,
}: {
  t: HeroMessages;
  ctx: Pick<HomeContext, "openJobs" | "jobsUpdated">;
}) {
  const { jobsView, jobs } = t;
  const rows = [
    { co: C.northwind, ...jobs.northwind, strong: true },
    { co: C.fabrikam, ...jobs.fabrikam, strong: true },
    { co: C.tailspin, ...jobs.tailspin, strong: false },
    { co: C.adatum, ...jobs.adatum, strong: false },
  ];
  return (
    <>
      <p className="sr-only">{jobsView.sr}</p>
      <div className={p.app} aria-hidden="true">
        <AppSide t={t} on="jobs" />
        <div className={p.main}>
          <div className={p.head}>
            <Head date={jobsLine(t, ctx)} title={jobsView.title} lede={jobsView.lede} />
            <div className={p.vt}>
              <span>
                <Icon name="board" />
                {jobsView.list}
              </span>
              <span className={p.on}>
                <Icon name="pin" />
                {jobsView.map}
              </span>
            </div>
          </div>
          <div className={p.jm}>
            <div className={p.panel}>
              <div className={p.jlTop}>
                <div className={p.chips}>
                  {Object.values(jobsView.chips).map((chip) => (
                    <span key={chip}>{chip}</span>
                  ))}
                </div>
              </div>
              {rows.map((row) => (
                <div key={row.co} className={p.job}>
                  <span className={p.co}>{row.co.charAt(0)}</span>
                  <div>
                    <div className={p.jobT}>{row.title}</div>
                    <div className={p.jobM}>
                      {row.co} · {row.place}
                    </div>
                    <span className={p.why}>{row.why}</span>
                  </div>
                  <MatchPill t={t} strong={row.strong} />
                </div>
              ))}
            </div>
            <div className={cn(p.panel, p.jmMap)}>
              <svg className={p.map} viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
                <MapBase />
              </svg>
              {MAP_PINS.map((pin) => (
                <i
                  key={`${pin.left}${pin.top}`}
                  className={cn(p.hp, PIN_CLASS[pin.kind])}
                  style={{ left: pin.left, top: pin.top }}
                >
                  {"rank" in pin ? pin.rank : null}
                </i>
              ))}
              <div className={p.tip} style={{ left: "46%", top: "calc(46% - 22px)" }}>
                <b>{C.northwind}</b>
                <span>{jobs.northwind.title}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function ChromePane({ t }: { t: HeroMessages }) {
  const { chrome, jobs } = t;
  const f = chrome.fields;
  const steps = [
    { label: chrome.steps.contact, state: "ok" },
    { label: chrome.steps.resume, state: "ok" },
    { label: chrome.steps.links, state: "ok" },
    { label: chrome.steps.answers, state: "now" },
    { label: chrome.steps.visa, state: "you" },
    { label: chrome.steps.review, state: "todo" },
  ] as const;
  return (
    <>
      <p className="sr-only">{fmt(chrome.sr, { site: SAMPLE.site })}</p>
      <div className={cn(p.app, p.web)} aria-hidden="true">
        <div className={p.form}>
          <div className={p.webH}>
            <span className={p.webLogo}>
              <i />
              {C.northwind}
            </span>
            <span>{chrome.nav.careers}</span>
            <span>{chrome.nav.teams}</span>
            <span>{fmt(chrome.nav.life, { company: C.northwind })}</span>
            <span className={p.webS}>{t.sample.site}</span>
          </div>
          <div className={p.webB}>
            <div className={p.webK}>{chrome.kicker}</div>
            <div className={p.jobH}>{jobs.northwind.title}</div>
            <div className={p.coLine}>
              {chrome.apply} · {t.sample.form}
            </div>
            <div className={p.fgrid}>
              <div>
                <span className={p.fl}>{f.name}</span>
                <div className={cn(p.inp, p.done)}>{SAMPLE.person}</div>
              </div>
              <div>
                <span className={p.fl}>{f.email}</span>
                <div className={cn(p.inp, p.done)}>{SAMPLE.email}</div>
              </div>
              <div>
                <span className={p.fl}>{f.resume}</span>
                <div className={cn(p.inp, p.done)}>
                  <span className={p.file}>
                    <Icon name="file" />
                    {SAMPLE.file}
                  </span>
                </div>
              </div>
              <div>
                <span className={p.fl}>
                  {f.visa}
                  <span className={p.needTag}>{chrome.needs}</span>
                </span>
                <div className={cn(p.inp, p.need)}>{f.select}</div>
              </div>
              <div className={p.full}>
                <span className={p.fl}>{f.why}</span>
                <div className={p.ta}>
                  {fmt(chrome.answer, { before: C.tailspin, company: C.northwind })}
                  <span className={p.caret} />
                  <br />
                  <span className={p.from}>
                    <Icon name="spark" />
                    {chrome.fromSaved}
                  </span>
                </div>
              </div>
            </div>
            <div className={p.submitRow}>
              <span className={p.ghSubmit}>{chrome.submit}</span>
              <span className={p.callout}>
                <Icon name="arrow" />
                {chrome.onlyYou}
              </span>
            </div>
          </div>
        </div>
        <div className={p.ottoPane}>
          <div className={p.opH}>
            <OttoMark />
            {SAMPLE.otto}
            <span className={p.opN}>{SAMPLE.fillStep}</span>
          </div>
          <div className={p.opT}>{rich(chrome.filling)}</div>
          <div className={p.opBar}>
            <i />
          </div>
          <ul className={p.opSteps}>
            {steps.map((step) => (
              <li key={step.label} className={cn(step.state === "ok" && p.d)}>
                {step.state === "ok" || step.state === "you" ? (
                  <Status state={step.state} />
                ) : (
                  <span className={cn(p.st, step.state === "now" ? p.now : p.todo)} />
                )}
                {step.label}
              </li>
            ))}
          </ul>
          <div className={p.opNote}>{rich(chrome.never)}</div>
        </div>
      </div>
    </>
  );
}
