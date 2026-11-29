import { fmt } from "@/i18n/format";
import { getMessages } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { loadHomeContext } from "./context";
import { Marquee } from "./marquee";
import s from "./proof.module.css";
import { WORKS_WITH } from "./sample";
import ui from "./ui.module.css";

// The live open-job count (left out when there's no real one), where Otto works, three promises and the marquee.
export async function ProofStrip() {
  const [t, { openJobs, jobsUpdated }] = await Promise.all([
    getMessages("homeHero"),
    loadHomeContext(),
  ]);
  const { proof } = t;
  return (
    <section aria-labelledby="proof-title" className={ui.row}>
      <h2 id="proof-title" className="sr-only">
        {proof.region}
      </h2>
      <div className={cn(ui.fr, ui.top)}>
        <div className={cn(s.prf, !openJobs && s.solo)}>
          {openJobs ? (
            <div className={s.jobs}>
              <span className={s.lab}>{proof.label}</span>
              <p className={s.dotnum}>
                <span aria-hidden="true">{openJobs}</span>
                <span className="sr-only">{fmt(proof.count, { count: openJobs })}</span>
              </p>
              <p className={s.cap}>
                <span>{proof.source}</span>
                {jobsUpdated ? <b>{fmt(proof.updated, { date: jobsUpdated })}</b> : null}
              </p>
            </div>
          ) : null}
          <div>
            <span className={s.lab}>{proof.worksWith}</span>
            <dl className={s.ww}>
              <dt className={s.k}>{proof.fillsOn}</dt>
              <dd className={s.v}>
                {WORKS_WITH.fillsForms.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </dd>
              <dt className={s.k}>{proof.findFrom}</dt>
              <dd className={cn(s.v, s.two)}>
                {WORKS_WITH.findJobsFrom.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </dd>
            </dl>
          </div>
        </div>
      </div>
      <div className={ui.fr}>
        <ul className={s.prom}>
          {Object.entries(t.promises).map(([key, promise]) => (
            <li key={key}>
              <h3>{promise.title}</h3>
              <p>{promise.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <Marquee copy={t.marquee} />
    </section>
  );
}
