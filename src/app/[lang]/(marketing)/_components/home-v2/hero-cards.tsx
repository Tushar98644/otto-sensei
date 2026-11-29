import { fmt } from "@/i18n/format";
import { rich } from "@/i18n/rich";
import { cn } from "@/lib/utils";
import s from "./hero.module.css";
import p from "./hero-panes.module.css";
import { checkRows, Fields, type HeroMessages } from "./hero-panes";
import { Icon } from "./icons";
import { SAMPLE } from "./sample";
import ui from "./ui.module.css";

// The two cards floating over the Today window; they hide when another tab is open.
export function HeroCards({ t }: { t: HeroMessages }) {
  const [, work, , dates, skills] = checkRows(t);
  return (
    <>
      <div className={cn(s.float, s.fLeft)} aria-hidden="true">
        <div className={p.fcard}>
          <div className={p.fcHead}>
            <span className={p.ic}>
              <Icon name="scan" />
            </span>
            <div>
              <div className={p.fcT}>{t.check.title}</div>
              <div className={p.fcS}>{SAMPLE.file}</div>
            </div>
            <span className={cn(ui.pill, ui.pGrey, p.pill)}>{t.sample.tag}</span>
          </div>
          <Fields rows={[work, dates, skills].filter((row) => row !== undefined)} />
          <div className={p.fcFoot}>
            <span>{rich(t.cards.toFix)}</span>
            <span className={cn(ui.abtn, ui.pri)}>
              {t.check.fix}
              <Icon name="arrow" />
            </span>
          </div>
        </div>
      </div>
      <div className={cn(s.float, s.fRight)} aria-hidden="true">
        <div className={cn(p.fcard, p.toast)}>
          <div className={p.fcHead}>
            <span className={p.ic}>
              <Icon name="fwd" />
            </span>
            <div>
              <div className={p.fcT}>
                {fmt(t.cards.moved, { company: SAMPLE.companies.woodgrove })}
              </div>
              <div className={p.fcS}>{t.cards.fromEmail}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
