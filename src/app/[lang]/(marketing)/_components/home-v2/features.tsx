import type { ReactNode } from "react";
import { IntentLink } from "@/components/site/intent-link";
import { ROUTES } from "@/components/site/routes";
import { FREE_JOB_MATCHES, PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/server";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { CheckResumeLink } from "./check-resume-link";
import { HOME_ANCHORS, loadHomeContext } from "./context";
import { BOLD, JobsMapSample, LineFixerSample, ResumeReadSample } from "./feature-visuals";
import { Icon, type IconName } from "./icons";
import s from "./tour.module.css";
import ui from "./ui.module.css";

export type TourCardProps = {
  // Grid span and tint from the kit, as ui.s8 + ui.tMint.
  className: string;
  id?: string;
  num: string;
  icon: IconName;
  kicker: string;
  tag: string;
  pro: boolean;
  title: ReactNode;
  body: ReactNode;
  link: ReactNode;
  visual: ReactNode;
  panelClassName?: string;
  sample: string;
  // The wide jobs card puts its words before the picture.
  wordsFirst?: boolean;
};

// One feature card: a tinted panel with a sample screen, then the number, tag, title, words and link.
export function TourCard(props: TourCardProps) {
  const panel = (
    <div className={cn(ui.pnl, props.panelClassName)} aria-hidden="true">
      {props.visual}
      <span className={ui.smp}>{props.sample}</span>
    </div>
  );
  const words = (
    <div className={ui.cb}>
      <div className={ui.kh}>
        <span className={ui.kb}>
          <Icon name={props.icon} />
        </span>
        <span className={ui.km}>
          {props.num} · {props.kicker}
        </span>
        <span className={cn(ui.tg, props.pro ? ui.pro : ui.free)}>{props.tag}</span>
      </div>
      <h3 className={ui.ct}>{props.title}</h3>
      <p className={ui.cbd}>{props.body}</p>
      {props.link}
    </div>
  );
  return (
    <article id={props.id} className={cn(ui.card, s.card, props.className)}>
      {props.wordsFirst ? words : panel}
      {props.wordsFirst ? panel : words}
    </article>
  );
}

const arrow = <Icon name="arrow" className={ui.iSm} />;

export function CardLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <IntentLink href={href} className={ui.clink}>
      {children}
      {arrow}
    </IntentLink>
  );
}

const TITLE_ID = "home-features-title";

// "Every step of the hunt": the resume check, line fixer and jobs cards.
export async function Features() {
  const [t, { format, href, openJobs, jobsUpdated }] = await Promise.all([
    getMessages("homeTour"),
    loadHomeContext(),
  ]);
  const { features, check, fixer, jobs } = t;
  const plans = { free: PLANS.free.name, pro: PLANS.pro.name };
  const jobsCount =
    openJobs === null
      ? null
      : jobsUpdated === null
        ? fmt(jobs.countOnly, { count: openJobs })
        : fmt(jobs.count, { count: openJobs, date: jobsUpdated });
  return (
    <section id={HOME_ANCHORS.features} className={ui.row} aria-labelledby={TITLE_ID}>
      <div className={ui.fr}>
        <div className={cn(ui.gc, ui.intro)}>
          <span className={ui.eyebrow}>
            <Icon name="spark" />
            {features.eyebrow}
          </span>
          <h2 id={TITLE_ID} className={ui.h2}>
            {features.title} <span className={ui.dim}>{features.dim}</span>
          </h2>
          <p className={ui.lead}>{rich(features.lead, BOLD)}</p>
          <IntentLink href={href(ROUTES.pricing)} className={s.sbtn}>
            {features.seeAll}
            {arrow}
          </IntentLink>
        </div>
      </div>
      <div className={ui.fr}>
        <div className={ui.cards}>
          <TourCard
            className={cn(ui.s8, ui.tMint)}
            panelClassName={s.kRc}
            num="01"
            icon="scan"
            kicker={check.kicker}
            tag={t.free}
            pro={false}
            title={check.title}
            body={rich(check.body, BOLD)}
            link={
              <CheckResumeLink
                copy={{ check: check.link, continueWith: check.continueWith }}
                className={ui.clink}
                trailing={arrow}
              />
            }
            visual={<ResumeReadSample t={check} />}
            sample={t.sample}
          />
          <TourCard
            className={cn(ui.s4, ui.solo, ui.tSand)}
            num="02"
            icon="wand"
            kicker={fixer.kicker}
            tag={t.free}
            pro={false}
            title={fixer.title}
            body={rich(fixer.body, BOLD, {
              freeFixes: format.plural(fixer.freeFixes, PLANS.free.limits.fix),
              pro: plans.pro,
            })}
            link={<CardLink href={href(SEO_PATHS.bulletChecker)}>{fixer.link}</CardLink>}
            visual={<LineFixerSample t={fixer} format={format} />}
            sample={t.sample}
          />
          <TourCard
            id={HOME_ANCHORS.jobs}
            className={cn(ui.s12, ui.hz, ui.tSky)}
            panelClassName={s.kMap}
            wordsFirst
            num="03"
            icon="pin"
            kicker={jobs.kicker}
            tag={t.free}
            pro={false}
            title={jobs.title}
            body={
              <>
                {jobsCount === null ? null : <b>{jobsCount}</b>}
                {jobsCount === null ? null : " "}
                {fmt(jobs.body, { ...plans, matches: format.number(FREE_JOB_MATCHES) })}
              </>
            }
            link={<CardLink href={href(ROUTES.dashboardJobs)}>{jobs.link}</CardLink>}
            visual={<JobsMapSample t={jobs} />}
            sample={t.sample}
          />
        </div>
      </div>
      <div className={cn(ui.fr, ui.gap, ui.hatch, ui.xr)} aria-hidden="true" />
    </section>
  );
}
