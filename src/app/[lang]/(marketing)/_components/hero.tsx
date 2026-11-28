import { Squiggle } from "@/components/doodles/doodles";
import { Otto } from "@/components/mascot/otto";
import { formatBytes } from "@/components/ui/file-check";
import { UPLOAD_LIMITS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import type { Localize } from "@/i18n/pages";
import { rich } from "@/i18n/rich";
import { countClaimWith, type JobCounts } from "@/lib/job-feed/counts";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import { displayItalic } from "./display-italic";
import { HeroCta, type HeroCtaCopy } from "./hero-cta";
import type { HomeMessages, HomeProps } from "./home-copy";
import { FRAME, HOME_STILLS, PLATE, Shot } from "./home-media";
import { HomeDropCue } from "./home-upload";
import { PAUSE_OFFSCREEN } from "./section";

export function heroCtaCopy(t: HomeMessages, href: Localize): HeroCtaCopy {
  const { noSignup, another, jobPost } = t.hero;
  return { cta: t.cta, noSignup, another, jobPost, jobMatch: href(SEO_PATHS.jobMatch) };
}

export function Hero({ t, format, href, jobCounts }: HomeProps & { jobCounts: JobCounts }) {
  const hero = t.hero;
  const open = countClaimWith((value) => format.number(value), jobCounts.open);
  return (
    <section
      aria-labelledby="hero-title"
      data-pause=""
      className={cn("overflow-x-clip", PAUSE_OFFSCREEN)}
    >
      <div className="container-page pt-10 sm:pt-14 lg:pt-18 xl:pt-24">
        <div className="max-w-190">
          <h1
            id="hero-title"
            className="font-display text-[2.625rem]/[2.75rem] font-normal tracking-[-0.015em] text-balance text-ink sm:text-[3.5rem]/[3.625rem] lg:text-[4rem]/[4rem] lg:tracking-[-0.02em] xl:text-display-1"
          >
            {hero.title}{" "}
            <em className={cn("block", displayItalic.className)}>
              {rich(hero.titleEm, {
                b: (chunk) => (
                  <span className="relative whitespace-nowrap">
                    {chunk}
                    <Squiggle className="absolute inset-x-0 top-4/5 h-auto w-full" />
                  </span>
                ),
              })}
            </em>
          </h1>
          <p className="mt-5 max-w-140 text-lg/7 text-pretty text-muted sm:mt-7 sm:text-lead">
            {open ? fmt(hero.lead, { count: open }) : hero.leadNoCount}
          </p>
          <HeroCta copy={heroCtaCopy(t, href)} />
        </div>
        <figure className={cn(PLATE, "relative mt-22 sm:mt-24 lg:mt-14 xl:mt-18")}>
          <div
            aria-hidden
            className="absolute right-4 bottom-full -mb-px h-16 w-28 sm:right-8 sm:h-20 sm:w-36 lg:h-25 lg:w-44 xl:right-14 xl:h-31 xl:w-56"
          >
            <Otto
              pose="peek"
              size={224}
              className="absolute inset-x-0 top-0 h-auto w-full motion-safe:animate-otto-peek"
            />
          </div>
          <div className={FRAME}>
            <Shot
              still={HOME_STILLS.hero}
              alt={hero.screenAlt}
              sizes="(min-width: 1280px) 1008px, (min-width: 1024px) 896px, calc(100vw - 80px)"
              phone={{ still: HOME_STILLS.heroPhone, sizes: "calc(100vw - 56px)" }}
              eager
              className="aspect-390/844 sm:aspect-16/10"
            />
          </div>
          <HomeDropCue
            copy={{
              drop: t.upload.drop,
              formats: fmt(t.upload.formats, { size: formatBytes(UPLOAD_LIMITS.maxBytes) }),
            }}
          />
        </figure>
      </div>
    </section>
  );
}
