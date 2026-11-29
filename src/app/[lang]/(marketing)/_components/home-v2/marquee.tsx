import type { CSSProperties } from "react";
import { rich } from "@/i18n/rich";
import { BrandGlyph, BrandSymbols, BRANDS } from "./brand-glyphs";
import type { HeroMessages } from "./hero-panes";
import { MarqueeBelt } from "./marquee-belt";
import s from "./proof.module.css";
import ui from "./ui.module.css";

type MarqueeCopy = HeroMessages["marquee"];

function Track({ copy, hidden = false }: { copy: MarqueeCopy; hidden?: boolean }) {
  return (
    <ul
      className={s.track}
      aria-label={hidden ? undefined : copy.label}
      aria-hidden={hidden ? true : undefined}
    >
      {BRANDS.map((brand) => (
        <li
          key={brand.name}
          className={s.item}
          style={brand.color ? ({ "--bc": brand.color } as CSSProperties) : undefined}
        >
          <span className={s.name}>
            <BrandGlyph brand={brand} />
            {brand.name}
          </span>
          <span className={s.kind}>{copy.kinds[brand.kind]}</span>
        </li>
      ))}
    </ul>
  );
}

// Two copies of the list slide left forever, paused off screen; reduced motion shows one still grid.
export function Marquee({ copy }: { copy: MarqueeCopy }) {
  return (
    <div className={ui.fr}>
      <div className={s.mqHead}>
        <p className={s.mqLead}>
          {rich(copy.lead.sites)}
          <br />
          {rich(copy.lead.apps)}
        </p>
      </div>
      <div className={s.mq}>
        <BrandSymbols />
        <MarqueeBelt className={s.belt} offClassName={s.off}>
          <Track copy={copy} />
          <Track copy={copy} hidden />
        </MarqueeBelt>
      </div>
    </div>
  );
}
