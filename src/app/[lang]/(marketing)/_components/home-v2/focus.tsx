import { GuideVideo, JOBS_CLIP } from "@/components/dashboard/applications/email/guide-video";
import { IntentLink } from "@/components/site/intent-link";
import { ROUTES } from "@/components/site/routes";
import { FREE_JOB_MATCHES, PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { getMessages } from "@/i18n/server";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { HOME_STILLS, Shot } from "../home-media";
import { CheckResumeLink } from "./check-resume-link";
import { HOME_ANCHORS, loadHomeContext } from "./context";
import { ExtensionLink } from "./extension-link";
import s from "./focus.module.css";
import { Icon } from "./icons";
import ui from "./ui.module.css";

const JOBS_TITLE = "home-jobs-title";
const SETUP_TITLE = "home-setup-title";

// Job Matches: the real Jobs page recording on the left, the short words on the right.
export async function JobMatches() {
  const [{ focus }, { href, openJobs, jobsUpdated }] = await Promise.all([
    getMessages("home"),
    loadHomeContext(),
  ]);
  const t = focus.jobs;
  const count =
    openJobs === null
      ? null
      : jobsUpdated === null
        ? fmt(t.countOnly, { count: openJobs })
        : fmt(t.count, { count: openJobs, date: jobsUpdated });
  return (
    <section id={HOME_ANCHORS.jobs} className={ui.row} aria-labelledby={JOBS_TITLE}>
      <div className={cn(ui.fr, ui.gap, ui.hatch, ui.xr)} aria-hidden="true" />
      <div className={cn(ui.fr, s.split)}>
        <figure className={cn(ui.gc, s.media)}>
          <div className={s.frame}>
            <GuideVideo src={JOBS_CLIP} width={1440} height={1000} controls={false} />
          </div>
          <figcaption className={s.cap}>{t.caption}</figcaption>
        </figure>
        <div className={cn(ui.gc, s.words)}>
          <span className={ui.eyebrow}>{t.eyebrow}</span>
          <h2 id={JOBS_TITLE} className={cn(ui.h2, s.h2)}>
            {t.title} <span className={ui.dim}>{t.dim}</span>
          </h2>
          <p className={cn(ui.lead, s.lead)}>{t.body}</p>
          {count === null ? null : <p className={s.count}>{count}</p>}
          <ul className={s.ticks}>
            {[t.points.direct, t.points.reason, t.points.filters].map((point) => (
              <li key={point}>
                <Icon name="check" className={s.tick} />
                {point}
              </li>
            ))}
          </ul>
          <div className={s.ctas}>
            <IntentLink
              href={href(ROUTES.dashboardJobs)}
              className={cn(ui.btn, ui.btnLg, ui.btnPri)}
            >
              {t.link}
              <Icon name="arrow" />
            </IntentLink>
            <IntentLink
              href={href(SEO_PATHS.startupJobs)}
              className={cn(ui.btn, ui.btnLg, ui.btnGhost)}
            >
              {t.browse}
            </IntentLink>
          </div>
        </div>
      </div>
    </section>
  );
}

// Set up once: add a resume, then install Otto for Chrome, each beside a real picture.
export async function Setup() {
  const [{ focus, cta }, { format }] = await Promise.all([getMessages("home"), loadHomeContext()]);
  const t = focus.setup;
  const step = cn(ui.btn, ui.btnGhost, s.stepLink);
  return (
    <section id={HOME_ANCHORS.setup} className={ui.row} aria-labelledby={SETUP_TITLE}>
      <div className={ui.fr}>
        <div className={cn(ui.gc, ui.intro)}>
          <span className={ui.eyebrow}>{t.eyebrow}</span>
          <h2 id={SETUP_TITLE} className={ui.h2}>
            {t.title} <span className={ui.dim}>{t.dim}</span>
          </h2>
        </div>
      </div>
      <ol className={cn(ui.fr, s.steps)}>
        <li className={cn(ui.gc, s.step)}>
          <div className={cn(s.shot, s.shotScreen)}>
            <Shot
              still={HOME_STILLS.hero}
              alt={t.resume.alt}
              sizes="(max-width: 1100px) 100vw, 560px"
              className={s.screen}
            />
          </div>
          <span className={s.num}>{t.resume.step}</span>
          <h3 className={s.stepTitle}>{t.resume.title}</h3>
          <p className={s.stepBody}>{t.resume.body}</p>
          <CheckResumeLink
            copy={{ check: t.resume.link, continueWith: cta.continueWith }}
            className={step}
            trailing={<Icon name="arrow" className={ui.iSm} />}
          />
        </li>
        <li className={cn(ui.gc, s.step)}>
          <div className={cn(s.shot, s.shotArt)}>
            <Shot
              still={HOME_STILLS.chromePromo}
              alt={t.extension.alt}
              sizes="(max-width: 1100px) 100vw, 560px"
              className={s.art}
            />
          </div>
          <span className={s.num}>{t.extension.step}</span>
          <h3 className={s.stepTitle}>{t.extension.title}</h3>
          <p className={s.stepBody}>{t.extension.body}</p>
          <ExtensionLink className={step} label={t.extension.link} />
        </li>
      </ol>
      <div className={ui.fr}>
        <p className={ui.capr}>
          {fmt(t.note, {
            free: PLANS.free.name,
            matches: format.number(FREE_JOB_MATCHES),
            pro: PLANS.pro.name,
            max: PLANS.max.name,
          })}
        </p>
      </div>
    </section>
  );
}
