import type { ReactNode } from "react";
import { IntentLink } from "@/components/site/intent-link";
import { ROUTES } from "@/components/site/routes";
import { PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { loadHomeContext } from "./context";
import { BOLD, FollowUpSample, InboxSample } from "./feature-visuals";
import { Icon } from "./icons";
import s from "./tour.module.css";
import ui from "./ui.module.css";

const TITLE_ID = "home-more-tools-title";

// One card: a tinted panel with a sample screen, then the label, title and words.
function TourCard(props: {
  // Grid span and tint from the kit, as ui.s8 + ui.tMint.
  className: string;
  kicker: string;
  title: ReactNode;
  body: ReactNode;
  visual: ReactNode;
  sample: string;
}) {
  return (
    <article className={cn(ui.card, s.card, props.className)}>
      <div className={ui.pnl} aria-hidden="true">
        {props.visual}
        <span className={ui.smp}>{props.sample}</span>
      </div>
      <div className={ui.cb}>
        <div className={ui.kh}>
          <span className={ui.km}>{props.kicker}</span>
        </div>
        <h3 className={ui.ct}>{props.title}</h3>
        <p className={ui.cbd}>{props.body}</p>
      </div>
    </article>
  );
}

// After you apply: the inbox board and follow-ups, with one way back to Job Matches.
export async function MoreTools() {
  const [t, { format, href }] = await Promise.all([getMessages("homeTour"), loadHomeContext()]);
  const { more, inbox, followUps } = t;
  return (
    <section className={ui.row} aria-labelledby={TITLE_ID}>
      <div className={ui.fr}>
        <div className={cn(ui.gc, ui.intro)}>
          <span className={ui.eyebrow}>{more.eyebrow}</span>
          <h2 id={TITLE_ID} className={ui.h2}>
            {more.title} <span className={ui.dim}>{more.dim}</span>
          </h2>
          <IntentLink href={href(ROUTES.dashboardJobs)} className={s.sbtn}>
            {more.link}
            <Icon name="arrow" className={ui.iSm} />
          </IntentLink>
        </div>
      </div>
      <div className={ui.fr}>
        <div className={ui.cards}>
          <TourCard
            className={cn(ui.s8, ui.tMint)}
            kicker={inbox.kicker}
            title={inbox.title}
            body={rich(inbox.body, BOLD)}
            visual={<InboxSample t={inbox} time={t.time} format={format} />}
            sample={t.sample}
          />
          <TourCard
            className={cn(ui.s4, ui.tSand)}
            kicker={followUps.kicker}
            title={rich(followUps.title, {
              b: (chunk) => <span className={ui.nw}>{chunk}</span>,
            })}
            body={rich(followUps.body, BOLD)}
            visual={<FollowUpSample t={followUps} />}
            sample={t.sample}
          />
        </div>
      </div>
      <div className={ui.fr}>
        <p className={ui.capr}>{fmt(more.caption, { pro: PLANS.pro.name, max: PLANS.max.name })}</p>
      </div>
      <div className={cn(ui.fr, ui.gap, ui.hatch, ui.xr)} aria-hidden="true" />
    </section>
  );
}
