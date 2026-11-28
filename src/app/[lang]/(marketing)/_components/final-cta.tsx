import { Otto } from "@/components/mascot/otto";
import { cn } from "@/lib/utils";
import type { HomeProps } from "./home-copy";
import { PrimaryCta } from "./primary-cta";
import { LAZY_SECTION, PAUSE_OFFSCREEN } from "./section";

export function FinalCta({ t }: Pick<HomeProps, "t">) {
  const words = t.finalCta;
  return (
    <section
      aria-labelledby="final-cta-title"
      data-lazy=""
      data-pause=""
      className={cn(
        "mt-12 bg-cream py-20 sm:mt-16 sm:py-28",
        LAZY_SECTION,
        PAUSE_OFFSCREEN,
        "[contain-intrinsic-size:auto_484px] sm:[contain-intrinsic-size:auto_532px]",
      )}
    >
      <div className="container-page flex flex-col items-center text-center">
        <Otto pose="read" size={176} title={words.otto} className="size-32 sm:size-44" />
        <h2
          id="final-cta-title"
          className="mt-8 font-display text-[2.375rem]/[2.625rem] font-normal tracking-[-0.018em] text-ink sm:text-[3.25rem]/14 xl:text-display-cta"
        >
          {words.title}
        </h2>
        <PrimaryCta copy={t.cta} className="mt-9" />
        <p className="mt-4 text-sm/5 text-subtle">{t.hero.noSignup}</p>
      </div>
    </section>
  );
}
