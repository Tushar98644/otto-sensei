import { getImageProps } from "next/image";
import { rich } from "@/i18n/rich";
import { getMessages } from "@/i18n/server";
import { cn } from "@/lib/utils";
import { BOLD } from "./feature-visuals";
import { Icon } from "./icons";
import s from "./tour.module.css";
import ui from "./ui.module.css";

// Otto's round icon at a small size, as next/image props without its client runtime; always beside words that name Otto.
export function ottoIconProps(size: number) {
  return getImageProps({
    src: "/brand/otto-sensei-icon-512.png",
    width: size,
    height: size,
    alt: "",
  }).props;
}

const TITLE_ID = "home-why-title";

// The Why Otto statement between hatched gaps.
export async function WhyOtto() {
  const t = await getMessages("homeTour");
  return (
    <section className={cn(ui.row, s.why)} aria-labelledby={TITLE_ID}>
      <div className={cn(ui.fr, ui.gap, ui.hatch, ui.xr)} aria-hidden="true" />
      <div className={ui.fr}>
        <div className={cn(ui.gc, s.stmt)}>
          <h2 id={TITLE_ID} className={s.mk}>
            <Icon name="spark" className={s.mkIcon} />
            {t.why.tag}
          </h2>
          <p className={s.stmtText}>{rich(t.why.text, BOLD)}</p>
          <p className={s.who}>
            {/* eslint-disable-next-line @next/next/no-img-element -- next/image's own props, without its client runtime */}
            <img {...ottoIconProps(32)} alt="" />
            {t.why.who}
          </p>
        </div>
      </div>
      <div className={cn(ui.fr, ui.gap, ui.hatch, ui.xr)} aria-hidden="true" />
    </section>
  );
}
