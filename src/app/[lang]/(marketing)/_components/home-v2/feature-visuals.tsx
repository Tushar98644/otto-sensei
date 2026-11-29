import type { CSSProperties } from "react";
import { PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import { rich, type RichTags } from "@/i18n/rich";
import { cn } from "@/lib/utils";
import { Icon, MapBase } from "./icons";
import { TOUR_SAMPLE } from "./tour-sample";
import s from "./tour.module.css";
import ui from "./ui.module.css";

type Tour = Messages["homeTour"];

// The kit styles <b> inside leads and card text, so bold words stay <b> here.
export const BOLD = { b: (chunk: string) => <b>{chunk}</b> } satisfies RichTags;

const { company } = TOUR_SAMPLE;
const initial = (name: string) => name.charAt(0);
const width = (percent: number): CSSProperties => ({ width: `${percent}%` });

export function ResumeReadSample({ t }: { t: Tour["check"] }) {
  const read = t.read;
  return (
    <>
      <div className={s.sheet}>
        <div className={s.fz} data-label={t.sheet.name}>
          <i className={cn(s.ln, s.lnName)} />
          <i className={s.ln} style={width(68)} />
        </div>
        <div className={s.fz} data-label={t.sheet.history}>
          <i className={cn(s.ln, s.lnHead)} />
          <i className={s.ln} />
          <i className={s.ln} style={width(86)} />
          <i className={s.ln} style={width(58)} />
          <i className={cn(s.ln, s.lnHead)} />
          <i className={s.ln} style={width(92)} />
        </div>
        <div className={s.fz} data-label={t.sheet.dates}>
          <i className={s.ln} style={width(42)} />
          <i className={s.ln} style={width(34)} />
        </div>
        <div className={cn(s.fz, s.bad)} data-label={t.sheet.table}>
          <span className={s.tb}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className={cn(ui.ui2, s.rd)}>
        <div className={s.rdH}>
          <span>{read.title}</span>
          <span className={s.rdF}>{TOUR_SAMPLE.file}</span>
        </div>
        <ul className={s.rdL}>
          <li>
            <span>{read.contact}</span>
            <span className={cn(ui.sp, ui.ok)}>
              <Icon name="check" />
              {read.found}
            </span>
          </li>
          <li className={s.phoneHide}>
            <span>{read.history}</span>
            <span className={cn(ui.sp, ui.ok)}>
              <Icon name="check" />
              {read.roles}
            </span>
          </li>
          <li>
            <span>{read.dates}</span>
            <span className={cn(ui.sp, ui.need)}>{read.styles}</span>
          </li>
          <li>
            <span>{read.skills}</span>
            <span className={cn(ui.sp, ui.need)}>{read.notRead}</span>
          </li>
        </ul>
        <div className={s.rdFt}>
          <span>{rich(read.toFix, BOLD)}</span>
          <span className={cn(ui.abtn, ui.pri)}>
            {read.fix}
            <Icon name="arrow" />
          </span>
        </div>
      </div>
    </>
  );
}

const ASK = { b: (chunk: string) => <span className={s.ask}>{chunk}</span> } satisfies RichTags;

export function LineFixerSample({ t, format }: { t: Tour["fixer"]; format: Format }) {
  return (
    <div className={cn(ui.ui2, ui.flt, s.lfx)}>
      <div className={s.lfxR}>
        <span className={s.lfxK}>{t.before}</span>
        <p>
          <s>{t.weak}</s>
        </p>
      </div>
      <div className={s.lfxR}>
        <span className={cn(s.lfxK, s.lfxAfter)}>{t.after}</span>
        <p>{rich(t.strong, ASK)}</p>
      </div>
      <div className={s.lfxF}>
        <span className={cn(ui.sp, ui.neu)}>{format.plural(t.fixes, PLANS.free.limits.fix)}</span>
        <span className={cn(ui.sp, ui.pro)}>
          <Icon name="spark" />
          {fmt(t.tailored, { company: company.northwind })}
        </span>
      </div>
    </div>
  );
}

const PINS = [
  { left: 58, top: 22, kind: "open" },
  { left: 90, top: 18, kind: "far" },
  { left: 72, top: 40, kind: "fit" },
  { left: 93, top: 58, kind: "far" },
  { left: 84, top: 74, kind: "fit" },
  { left: 62, top: 82, kind: "open" },
  { left: 96, top: 86, kind: "fit" },
] as const;

const at = (left: number, top: number): CSSProperties => ({ left: `${left}%`, top: `${top}%` });

export function JobsMapSample({ t }: { t: Tour["jobs"] }) {
  const rows = [
    { words: t.rows.first, company: company.northwind, partial: false },
    { words: t.rows.second, company: company.fabrikam, partial: false },
    { words: t.rows.third, company: company.tailspin, partial: true },
  ];
  return (
    <>
      <svg
        className={s.map}
        viewBox="0 0 400 260"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <MapBase />
      </svg>
      {PINS.map((pin) => (
        <i
          key={`${pin.left}-${pin.top}`}
          className={cn(s.kpin, pin.kind === "open" && s.kpinOpen, pin.kind === "fit" && s.kpinFit)}
          style={at(pin.left, pin.top)}
        />
      ))}
      <div className={cn(ui.ui2, s.pinc)} style={at(72, 40)}>
        <b>{company.northwind}</b>
        <span>
          {t.pin}
          <Icon name="check" />
        </span>
      </div>
      <div className={cn(ui.ui2, s.jl)}>
        <div className={s.jlH}>
          <span>{t.ranked}</span>
          <span className={cn(ui.sp, ui.neu)}>{t.filter}</span>
        </div>
        {rows.map((row) => (
          <div key={row.company} className={s.jr}>
            <span className={ui.tile}>{initial(row.company)}</span>
            <div>
              <b>{row.words.title}</b>
              <span className={s.jrMeta}>{fmt(row.words.meta, { company: row.company })}</span>
              <em>{row.words.why}</em>
            </div>
            <span className={cn(s.ring, row.partial && s.ringPart)}>
              <Icon name="check" />
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

type BoardCard = { company: string; role: string; hot?: boolean; reply?: boolean; when?: boolean };

export function InboxSample({
  t,
  time,
  format,
}: {
  t: Tour["inbox"];
  time: string;
  format: Format;
}) {
  const { roles } = t;
  const columns: { label: string; tone: string | undefined; cards: BoardCard[] }[] = [
    {
      label: t.columns.toApply,
      tone: ui.neu,
      cards: [
        { company: company.adatum, role: roles.product },
        { company: company.litware, role: roles.lead },
      ],
    },
    {
      label: t.columns.applied,
      tone: ui.neu,
      cards: [
        { company: company.tailspin, role: roles.ux },
        { company: company.contoso, role: roles.product },
        { company: company.fabrikam, role: roles.product },
      ],
    },
    {
      label: t.columns.interview,
      tone: ui.sch,
      cards: [
        { company: company.northwind, role: roles.senior, hot: true, reply: true },
        { company: company.woodgrove, role: roles.product, when: true },
      ],
    },
  ];
  return (
    <div className={cn(ui.ui2, ui.uwin, ui.cut)}>
      <div className={ui.wBar}>
        <span className={s.wT}>{t.window}</span>
        <span className={s.wNote}>
          <i className={s.gd} />
          {fmt(t.note, { company: company.northwind })}
        </span>
      </div>
      <div className={s.ibx}>
        {columns.map((column) => (
          <div key={column.label} className={s.col}>
            <div className={s.colH}>
              <span className={cn(ui.sp, column.tone)}>{column.label}</span>
              <span className={s.cnt}>{format.number(column.cards.length)}</span>
            </div>
            {column.cards.map((card) => (
              <div key={card.company} className={cn(s.kc, card.hot && s.kcHot)}>
                <span className={cn(ui.tile, s.kcTile)}>{initial(card.company)}</span>
                <div>
                  <b>{card.company}</b>
                  <span className={s.kcRole}>{card.role}</span>
                  {card.reply ? (
                    <em>
                      <i className={s.gd} />
                      {t.newReply}
                    </em>
                  ) : null}
                  {card.when ? (
                    <em className={s.when}>
                      <Icon name="cal" />
                      {time}
                    </em>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function FollowUpSample({ t }: { t: Tour["followUps"] }) {
  return (
    <div className={cn(ui.ui2, ui.flt, s.fu)}>
      <div className={s.fuH}>
        <span>
          <b>{t.to}</b> {TOUR_SAMPLE.contact.full} · {company.contoso}
        </span>
        <span className={cn(ui.sp, ui.need)}>{t.due}</span>
      </div>
      <p className={s.fuS}>{t.subject}</p>
      <p className={s.fuB}>
        {fmt(t.text, { name: TOUR_SAMPLE.contact.first })}
        <span className={s.caret} />
      </p>
      <div className={s.fuF}>
        <span className={s.fuY}>{t.youSend}</span>
        <span className={ui.abtn}>{t.edit}</span>
        <span className={cn(ui.abtn, ui.pri)}>{t.send}</span>
      </div>
    </div>
  );
}

export function PrepSample({ t, time }: { t: Tour["prep"]; time: string }) {
  return (
    <div className={cn(ui.ui2, ui.flt, s.pp)}>
      <div className={s.ppH}>
        <span>
          {company.woodgrove} · {time}
        </span>
        <span className={s.ppN}>{t.step}</span>
      </div>
      <div className={s.ppBar}>
        <i />
      </div>
      <p className={s.ppQ}>{t.question}</p>
      <div className={s.ppS}>
        <Icon name="file" className={s.ppIcon} />
        {fmt(t.story, { company: company.fabrikam })}
      </div>
      <div className={s.ppT}>
        <span className={cn(ui.sp, ui.ok)}>
          <Icon name="check" />
          {t.brief}
        </span>
        <span className={cn(ui.sp, ui.ok)}>
          <Icon name="check" />
          {t.ask}
        </span>
      </div>
    </div>
  );
}

export function PortfolioSample({ t }: { t: Tour["portfolio"] }) {
  const tiles = [
    {
      title: fmt(t.tiles.checkout, { company: company.fabrikam }),
      kind: t.caseStudy,
      tone: s.ptlSand,
    },
    {
      title: fmt(t.tiles.system, { company: company.tailspin }),
      kind: t.caseStudy,
      tone: s.ptlSky,
    },
    {
      title: fmt(t.tiles.payments, { company: company.northwind }),
      kind: t.sideProject,
      tone: cn(s.ptlMint, s.phoneHide),
    },
  ];
  return (
    <div className={cn(ui.ui2, ui.uwin, ui.cut)}>
      <div className={ui.wBar}>
        <span className={ui.dots}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.wUrl}>{fmt(t.window, { name: TOUR_SAMPLE.slug })}</span>
        <span className={cn(ui.sp, ui.ok)}>
          <Icon name="spark" />
          {t.built}
        </span>
      </div>
      <div className={s.pfB}>
        <div className={s.pfTop}>
          <div>
            <p className={s.pfName}>{TOUR_SAMPLE.person}</p>
            <p className={s.pfBio}>{t.bio}</p>
          </div>
          <span className={cn(ui.abtn, s.phoneHide)}>{t.contact}</span>
        </div>
        <div className={s.pfTiles}>
          {tiles.map((tile) => (
            <div key={tile.title} className={cn(s.ptl, tile.tone)}>
              <i />
              <b>{tile.title}</b>
              <span>{tile.kind}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
