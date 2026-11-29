import type { ReactNode } from "react";
import { PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import type { Messages } from "@/i18n/messages";
import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/server";
import { cn } from "@/lib/utils";
import s from "./band.module.css";
import { ChromeBandReveal } from "./chrome-band-reveal";
import { HOME_ANCHORS } from "./context";
import { BOLD } from "./feature-visuals";
import { Icon } from "./icons";
import { TOUR_SAMPLE } from "./tour-sample";
import ui from "./ui.module.css";
import { ottoIconProps } from "./why-otto";

type Band = Messages["homeTour"]["band"];

const TITLE_ID = "home-chrome-title";
const { company } = TOUR_SAMPLE;

function Field({
  label,
  children,
  full,
}: {
  label: ReactNode;
  children: ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? s.full : undefined}>
      <span className={s.fl}>{label}</span>
      {children}
    </div>
  );
}

function OttoIcon({ size }: { size: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- next/image's own props, without its client runtime
  return <img {...ottoIconProps(size)} alt="" />;
}

function FormSample({ form }: { form: Band["form"] }) {
  return (
    <ChromeBandReveal className={s.form}>
      <p className={s.job}>{form.job}</p>
      <p className={s.coLine}>{fmt(form.meta, { company: company.northwind })}</p>
      <div className={s.fgrid}>
        <Field label={form.name}>
          <div className={cn(s.inp, s.ok)}>{TOUR_SAMPLE.person}</div>
        </Field>
        <Field label={form.email}>
          <div className={cn(s.inp, s.ok)}>{TOUR_SAMPLE.email}</div>
        </Field>
        <Field label={form.resume}>
          <div className={cn(s.inp, s.ok)}>
            <span className={s.file}>
              <Icon name="file" className={ui.iSm} />
              {TOUR_SAMPLE.file}
            </span>
          </div>
        </Field>
        <Field label={form.portfolio}>
          <div className={cn(s.inp, s.ok)}>{TOUR_SAMPLE.site}</div>
        </Field>
        <Field label={form.why} full>
          <div className={s.ta}>
            {fmt(form.answer, { past: company.tailspin, company: company.northwind })}
            <span className={s.caret} />
            <br />
            <span className={s.from}>
              <Icon name="spark" className={ui.iXs} />
              {form.from}
            </span>
          </div>
        </Field>
        <Field
          label={
            <>
              {form.visa} <span className={s.needTag}>{form.needsYou}</span>
            </>
          }
        >
          <div className={cn(s.inp, s.need)}>{form.select}</div>
        </Field>
        <Field
          label={
            <>
              {form.gender} <span className={s.leftTag}>{form.leftForYou}</span>
            </>
          }
        >
          <div className={cn(s.inp, s.left)}>{form.select}</div>
        </Field>
      </div>
      <div className={s.submitRow}>
        <span className={s.submit}>{form.submit}</span>
        <span className={s.callout}>
          <Icon name="arrow" className={cn(ui.iSm, s.back)} />
          {form.onlyYou}
        </span>
      </div>
    </ChromeBandReveal>
  );
}

function OttoPane({ pane }: { pane: Band["pane"] }) {
  const { steps } = pane;
  return (
    <div className={s.pane}>
      <div className={s.opH}>
        <OttoIcon size={20} />
        {pane.title}
        <span className={cn(ui.tg, ui.pro, s.opTag)}>{PLANS.pro.name}</span>
      </div>
      <p className={s.opT}>{rich(pane.status, BOLD)}</p>
      <div className={s.opBar}>
        <i />
      </div>
      <ul className={s.opSteps}>
        {[steps.contact, steps.resume, steps.links].map((step) => (
          <li key={step} className={s.done}>
            <span className={cn(s.st, s.stOk)}>
              <Icon name="check" className={ui.iXs} />
            </span>
            {step}
          </li>
        ))}
        <li className={s.done}>
          <span className={cn(s.st, s.stNow)} />
          {steps.answers}
        </li>
        <li>
          <span className={cn(s.st, s.stYou)}>
            <Icon name="alert" className={ui.iXs} />
          </span>
          {steps.visa}
        </li>
        <li>
          <span className={cn(s.st, s.stLeft)} />
          {steps.gender}
        </li>
      </ul>
      <p className={s.opNote}>{rich(pane.note, BOLD)}</p>
    </div>
  );
}

// The dark Otto for Chrome band: what Fill with Otto does, beside a sample application form.
export async function ChromeBand() {
  const { band } = await getMessages("homeTour");
  return (
    <section id={HOME_ANCHORS.chrome} className={s.band} aria-labelledby={TITLE_ID}>
      <div className={ui.fr}>
        <div className={cn(ui.gc, ui.intro)}>
          <span className={ui.eyebrow}>
            <Icon name="puzzle" />
            {band.eyebrow}
          </span>
          <h2 id={TITLE_ID} className={cn(ui.h2, s.title)}>
            {band.title} <span className={cn(ui.dim, s.dim)}>{band.dim}</span>
          </h2>
          <p className={ui.lead}>{rich(band.lead, BOLD)}</p>
        </div>
      </div>
      <div className={cn(ui.fr, s.split)}>
        <div className={cn(ui.gc, s.words)}>
          <div className={ui.kh}>
            <span className={cn(ui.kb, s.kb)}>
              <Icon name="puzzle" />
            </span>
            <span className={ui.km}>04 · {band.kicker}</span>
            <span className={cn(ui.tg, ui.pro)}>{PLANS.pro.name}</span>
          </div>
          <h3 className={cn(ui.ct, s.ct)}>{band.cardTitle}</h3>
          <p className={ui.cbd}>{rich(band.body, BOLD)}</p>
          <ul className={s.ticks}>
            {[band.ticks.details, band.ticks.left, band.ticks.submit].map((tick) => (
              <li key={tick}>
                <Icon name="check" className={s.tick} />
                {tick}
              </li>
            ))}
          </ul>
        </div>
        <div className={cn(ui.gc, s.visual)}>
          <div className={s.browser} aria-hidden="true">
            <div className={s.bBar}>
              <span className={cn(ui.dots, s.dots)}>
                <i />
                <i />
                <i />
              </span>
              <div className={s.bUrl}>
                <Icon name="lock" className={ui.iXs} />
                {TOUR_SAMPLE.applyUrl}
              </div>
              <span className={s.bExt}>
                <OttoIcon size={14} />
              </span>
            </div>
            <div className={s.bBody}>
              <FormSample form={band.form} />
              <OttoPane pane={band.pane} />
            </div>
          </div>
        </div>
      </div>
      <div className={ui.fr}>
        <p className={ui.capr}>{fmt(band.caption, { pro: PLANS.pro.name, max: PLANS.max.name })}</p>
      </div>
    </section>
  );
}
