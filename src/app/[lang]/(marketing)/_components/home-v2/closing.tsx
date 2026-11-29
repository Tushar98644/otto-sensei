import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { CheckResumeLink } from "./check-resume-link";
import s from "./close.module.css";
import { HOME_ANCHORS } from "./context";
import { OttoIcon } from "./home-nav";
import { Icon } from "./icons";
import ui from "./ui.module.css";

// The closing call to action: the free resume check, or a look at the sample day.
export async function Closing() {
  const { closing: t, cta } = await getMessages("homeClose");
  return (
    <section aria-labelledby="closing-title" className={cn(s.closing, ui.rail)}>
      <div className={ui.wrap}>
        <div className={s.cta}>
          <div className={s.otter}>
            <OttoIcon size={60} alt={t.otterAlt} />
          </div>
          <h2 id="closing-title" className={cn(ui.h2, s.ctaTitle)}>
            {t.title}
          </h2>
          <p className={cn(ui.lead, s.ctaLead)}>{rich(t.lead, { b: (chunk) => <b>{chunk}</b> })}</p>
          <div className={cn(ui.ctas, s.ctaRow)}>
            <CheckResumeLink
              copy={cta}
              className={cn(ui.btn, ui.btnLg, ui.btnPri)}
              trailing={<Icon name="arrow" />}
            />
            <a href={`#${HOME_ANCHORS.today}`} className={cn(ui.btn, ui.btnLg, ui.btnGhost)}>
              {t.sample}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
