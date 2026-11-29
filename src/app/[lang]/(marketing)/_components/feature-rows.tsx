import type { ReactNode } from "react";
import { PORTFOLIO_ROUTE } from "@/components/portfolio/route";
import { ROUTES } from "@/components/site/routes";
import { FREE_JOB_MATCHES, PLANS } from "@/config/plans";
import { fmt } from "@/i18n/format";
import { CHROME_STORE_URL } from "@/lib/extension/store";
import { countClaimWith, type JobCounts } from "@/lib/job-feed/counts";
import { PORTFOLIO_TEMPLATE_IDS } from "@/lib/portfolio/types";
import { SEO_PATHS } from "@/lib/seo-pages/paths";
import { cn } from "@/lib/utils";
import type { HomeMessages, HomeProps } from "./home-copy";
import {
  FRAME,
  HOME_CLIPS,
  HOME_STILLS,
  PLATE,
  Shot,
  type HomeClip,
  type HomeStill,
} from "./home-media";
import { HomeVideo } from "./home-video";
import { ArrowLink, Section } from "./section";

const WIDE = "(min-width: 1280px) 560px, (min-width: 1024px) 510px, calc(100vw - 56px)";
const HALF = "(min-width: 1280px) 270px, (min-width: 1024px) 250px, calc(50vw - 36px)";
const PHONE = "(min-width: 640px) 240px, calc(50vw - 36px)";
const ENGLISH_VIDEO = { play: "Play", pause: "Pause" };

type Pane = { still: HomeStill; alt: string; label?: string };

type Media =
  | { kind: "image"; still: HomeStill; alt: string }
  | { kind: "pair"; panes: [Pane, Pane]; phone?: boolean }
  | { kind: "video"; clip: HomeClip };

type Row = {
  key: string;
  id?: string;
  label?: string;
  pro?: boolean;
  title: string;
  text: string;
  facts?: string[];
  link?: { href: string; label: string; newTab?: string };
  media: Media;
};

function MediaPlate({ media, labels }: { media: Media; labels: { play: string; pause: string } }) {
  if (media.kind === "pair") {
    return (
      <div className={cn(PLATE, "grid grid-cols-2 items-start gap-3 sm:gap-4 xl:gap-5")}>
        {media.panes.map((pane) => (
          <figure key={pane.still.name} className={cn("w-full", media.phone && "mx-auto max-w-60")}>
            {pane.label ? (
              <figcaption className="mb-2 text-[0.8125rem]/[1.125rem] font-medium text-muted sm:mb-3 sm:text-sm">
                {pane.label}
              </figcaption>
            ) : null}
            <div className={FRAME}>
              <Shot still={pane.still} alt={pane.alt} sizes={media.phone ? PHONE : HALF} />
            </div>
          </figure>
        ))}
      </div>
    );
  }
  return (
    <div className={PLATE}>
      <div className={FRAME}>
        {media.kind === "image" ? (
          <Shot still={media.still} alt={media.alt} sizes={WIDE} />
        ) : (
          <HomeVideo
            src={media.clip.src}
            width={media.clip.width}
            height={media.clip.height}
            labels={labels}
          />
        )}
      </div>
    </div>
  );
}

function ProTag({ label, included }: { label: string; included: string }) {
  return (
    <span className="inline-flex h-5.5 items-center rounded-md border border-pro-line px-2 text-xs/4 font-semibold tracking-[0.02em] text-primary">
      <span aria-hidden>{label}</span>
      <span className="sr-only">{included}</span>
    </span>
  );
}

const LAZY_ROW =
  "[contain-intrinsic-size:auto_820px] sm:[contain-intrinsic-size:auto_760px] lg:[contain-intrinsic-size:auto_560px] xl:[contain-intrinsic-size:auto_640px]";

function FeatureRow({
  row,
  mediaLeft,
  pro,
  labels,
}: {
  row: Row;
  mediaLeft: boolean;
  pro: ReactNode;
  labels: { play: string; pause: string };
}) {
  const titleId = `feature-${row.key}-title`;
  return (
    <Section
      id={row.id}
      labelledBy={titleId}
      className="py-12 sm:py-16 xl:py-20"
      lazySize={row.id === "how" ? undefined : LAZY_ROW}
    >
      <div
        className={cn(
          "grid items-center gap-7 sm:gap-8 lg:gap-x-16 xl:gap-x-24",
          mediaLeft
            ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]"
            : "lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]",
        )}
      >
        <div
          className={cn(
            "order-2 max-w-140 lg:order-none lg:row-start-1 lg:max-w-100",
            mediaLeft ? "lg:col-start-2" : "lg:col-start-1",
          )}
        >
          {row.label || row.pro ? (
            <p className="mb-4 flex items-center gap-2 text-sm/5 font-medium text-muted">
              {row.label}
              {row.pro ? pro : null}
            </p>
          ) : null}
          <h2
            id={titleId}
            className="font-display text-[2rem]/9 font-normal tracking-[-0.01em] text-balance text-ink sm:text-[2.375rem]/[2.625rem] xl:text-display-3"
          >
            {row.title}
          </h2>
          <p className="mt-4 text-[1.0625rem]/7 text-pretty text-muted sm:mt-5 xl:text-body-lg">
            {row.text}
          </p>
          {row.facts?.length ? (
            <ul role="list" className="mt-6">
              {row.facts.map((fact) => (
                <li
                  key={fact}
                  className="border-t border-border py-3 text-[0.9375rem]/[1.375rem] text-ink last:border-b"
                >
                  {fact}
                </li>
              ))}
            </ul>
          ) : null}
          {row.link ? (
            <p className="mt-7">
              <ArrowLink href={row.link.href} newTab={row.link.newTab}>
                {row.link.label}
              </ArrowLink>
            </p>
          ) : null}
        </div>
        <div
          className={cn(
            "order-1 lg:order-none lg:row-start-1",
            mediaLeft ? "lg:col-start-1" : "lg:col-start-2",
          )}
        >
          <MediaPlate media={row.media} labels={labels} />
        </div>
      </div>
    </Section>
  );
}

export function featureRows(
  t: HomeMessages["features"],
  { open, format, href }: { open: string | null } & Pick<HomeProps, "format" | "href">,
): Row[] {
  return [
    {
      key: "check",
      id: "how",
      title: t.check.title,
      text: t.check.text,
      link: { href: href(SEO_PATHS.ats), label: t.check.link },
      media: {
        kind: "pair",
        panes: [
          { still: HOME_STILLS.checkSee, alt: t.check.seeAlt, label: t.check.see },
          { still: HOME_STILLS.checkReads, alt: t.check.readsAlt, label: t.check.reads },
        ],
      },
    },
    {
      key: "line-fix",
      title: t.lineFix.title,
      text: t.lineFix.text,
      facts: [fmt(t.lineFix.fact, { fixes: format.number(PLANS.free.limits.fix) })],
      link: { href: ROUTES.studio, label: t.lineFix.link },
      media: {
        kind: "pair",
        phone: true,
        panes: [
          { still: HOME_STILLS.lineFixAnswered, alt: t.lineFix.answeredAlt },
          { still: HOME_STILLS.lineFixResult, alt: t.lineFix.resultAlt },
        ],
      },
    },
    {
      key: "jobs",
      id: "jobs",
      title: open ? fmt(t.jobs.title, { count: open }) : t.jobs.titleNoCount,
      text: fmt(t.jobs.text, { free: format.number(FREE_JOB_MATCHES) }),
      link: { href: ROUTES.dashboardJobs, label: t.jobs.link },
      media: { kind: "video", clip: HOME_CLIPS.jobs },
    },
    {
      key: "match",
      id: "chrome-extension",
      label: CHROME_STORE_URL ? t.chrome : t.chromeSoon,
      title: t.match.title,
      text: t.match.text,
      link: CHROME_STORE_URL
        ? { href: CHROME_STORE_URL, label: t.match.link, newTab: t.newTab }
        : undefined,
      media: { kind: "image", still: HOME_STILLS.match, alt: t.match.alt },
    },
    {
      key: "fill",
      label: CHROME_STORE_URL ? t.chrome : t.chromeSoon,
      pro: true,
      title: t.fill.title,
      text: t.fill.text,
      media: { kind: "image", still: HOME_STILLS.fill, alt: t.fill.alt },
    },
    {
      key: "inbox",
      id: "email-tracking",
      pro: true,
      title: t.inbox.title,
      text: t.inbox.text,
      link: { href: href(SEO_PATHS.applicationTracker), label: t.inbox.link },
      media: { kind: "image", still: HOME_STILLS.inbox, alt: t.inbox.alt },
    },
    {
      key: "interview",
      id: "interview-prep",
      pro: true,
      title: t.interview.title,
      text: t.interview.text,
      link: { href: href(SEO_PATHS.interviewPrep), label: t.interview.link },
      media: { kind: "video", clip: HOME_CLIPS.interview },
    },
    {
      key: "portfolio",
      id: "portfolio",
      pro: true,
      title: t.portfolio.title,
      text: fmt(t.portfolio.text, { count: format.number(PORTFOLIO_TEMPLATE_IDS.length) }),
      link: { href: PORTFOLIO_ROUTE, label: t.portfolio.link },
      media: {
        kind: "pair",
        phone: true,
        panes: [
          { still: HOME_STILLS.portfolioPaper, alt: t.portfolio.paperAlt },
          { still: HOME_STILLS.portfolioGazette, alt: t.portfolio.gazetteAlt },
        ],
      },
    },
  ];
}

// Real product screens beside one headline and a line or two; the media swaps sides on each row, and phones show it first.
export function FeatureRows({
  t,
  format,
  href,
  common,
  jobCounts,
}: HomeProps & { jobCounts: JobCounts }) {
  const open = countClaimWith((value) => format.number(value), jobCounts.open);
  const words = t.features;
  const pro = (
    <ProTag
      label={PLANS.pro.name}
      included={fmt(words.proIncluded, { pro: PLANS.pro.name, max: PLANS.max.name })}
    />
  );
  return (
    <>
      {featureRows(words, { open, format, href }).map((row, index) => (
        <FeatureRow
          key={row.key}
          row={row}
          mediaLeft={index % 2 === 0}
          pro={pro}
          labels={common?.video ?? ENGLISH_VIDEO}
        />
      ))}
    </>
  );
}
