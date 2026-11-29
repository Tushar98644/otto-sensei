import { PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/server";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { loadHomeContext } from "./context";
import { BOLD, FollowUpSample, InboxSample, PortfolioSample, PrepSample } from "./feature-visuals";
import { CardLink, TourCard } from "./features";
import ui from "./ui.module.css";

const TITLE_ID = "home-more-tools-title";

// The Pro tools after the Chrome band: inbox board, follow-ups, interview prep and portfolio site.
export async function MoreTools() {
  const [t, { format, href }] = await Promise.all([getMessages("homeTour"), loadHomeContext()]);
  const { inbox, followUps, prep, portfolio } = t;
  return (
    <section className={ui.row} aria-labelledby={TITLE_ID}>
      <h2 id={TITLE_ID} className="sr-only">
        {t.more.label}
      </h2>
      <div className={cn(ui.fr, ui.gap, ui.hatch, ui.xr)} aria-hidden="true" />
      <div className={ui.fr}>
        <div className={ui.cards}>
          <TourCard
            className={cn(ui.s8, ui.tMint)}
            kicker={inbox.kicker}
            title={inbox.title}
            body={rich(inbox.body, BOLD)}
            link={<CardLink href={href(SEO_PATHS.applicationTracker)}>{inbox.link}</CardLink>}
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
            link={<CardLink href={href(SEO_PATHS.coverLetterGenerator)}>{followUps.link}</CardLink>}
            visual={<FollowUpSample t={followUps} />}
            sample={t.sample}
          />
          <TourCard
            className={cn(ui.s4, ui.tSky)}
            kicker={prep.kicker}
            title={prep.title}
            body={rich(prep.body, BOLD)}
            link={<CardLink href={href(SEO_PATHS.interviewPrep)}>{prep.link}</CardLink>}
            visual={<PrepSample t={prep} time={t.time} />}
            sample={t.sample}
          />
          <TourCard
            className={cn(ui.s8, ui.tMint)}
            kicker={portfolio.kicker}
            title={portfolio.title}
            body={rich(portfolio.body, BOLD)}
            link={<CardLink href={href(SEO_PATHS.portfolioBuilder)}>{portfolio.link}</CardLink>}
            visual={<PortfolioSample t={portfolio} />}
            sample={t.sample}
          />
        </div>
      </div>
      <div className={ui.fr}>
        <p className={ui.capr}>
          {fmt(t.more.caption, { pro: PLANS.pro.name, max: PLANS.max.name })}
        </p>
      </div>
      <div className={cn(ui.fr, ui.gap, ui.hatch, ui.xr)} aria-hidden="true" />
    </section>
  );
}
