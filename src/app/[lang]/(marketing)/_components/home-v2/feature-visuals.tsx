import { fmt } from "@/i18n/format";
import type { Format } from "@/i18n/intl";
import type { Messages } from "@/i18n/messages";
import type { RichTags } from "@/i18n/rich";
import { cn } from "@/lib/utils";
import { Icon } from "./icons";
import { TOUR_SAMPLE } from "./tour-sample";
import s from "./tour.module.css";
import ui from "./ui.module.css";

type Tour = Messages["homeTour"];

// The kit styles <b> inside leads and card text, so bold words stay <b> here.
export const BOLD = { b: (chunk: string) => <b>{chunk}</b> } satisfies RichTags;

const { company } = TOUR_SAMPLE;
const initial = (name: string) => name.charAt(0);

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
