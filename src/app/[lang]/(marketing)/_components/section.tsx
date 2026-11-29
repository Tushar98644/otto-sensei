import Link from "next/link";
import type { ReactNode } from "react";
import { siteButton } from "@/components/site-v2/button";
import { Icon } from "@/components/site-v2/icons";
import k from "@/components/site-v2/kit.module.css";
import { cn } from "@/lib/utils";

// Below the fold: the browser skips laying out and painting it until it nears the screen.
export const LAZY_SECTION = "[content-visibility:auto] data-rendered:[content-visibility:visible]";

// A lazy section clips its paint, so a section with no bottom padding gets room for a focus ring.
const EDGE_ROOM = "pb-2 -mb-2";

// Only Otto's looping SVG parts: one-shot entrances still finish while off screen, as before.
export const PAUSE_OFFSCREEN = "data-offscreen:[&_svg_*]:[animation-play-state:paused]!";

export type SectionProps = {
  id?: string;
  labelledBy: string;
  className?: string;
  // Below the fold: contain-intrinsic-size classes holding the section's height until it renders.
  lazySize?: string;
  animated?: boolean;
  children: ReactNode;
};

export function Section({
  id,
  labelledBy,
  className,
  lazySize,
  animated = false,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-lazy={lazySize ? "" : undefined}
      data-pause={animated ? "" : undefined}
      className={cn(
        "scroll-mt-16 pt-24 sm:pt-32",
        lazySize && [LAZY_SECTION, EDGE_ROOM, lazySize],
        animated && PAUSE_OFFSCREEN,
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export type SectionHeaderProps = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  align?: "center" | "start";
  className?: string;
};

// The kit's section heading (kit.module.css .h2) as utilities, so a page's own classes still win.
export const SECTION_TITLE_CLASSES =
  "text-[32px]/[1.08] font-semibold tracking-[-0.03em] text-balance text-ink sm:text-5xl/[1.05]";

export function SectionHeader({
  id,
  eyebrow,
  title,
  children,
  align = "start",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex max-w-2xl flex-col",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? <p className={cn(k.eyebrow, "mb-6")}>{eyebrow}</p> : null}
      <h2 id={id} className={SECTION_TITLE_CLASSES}>
        {title}
      </h2>
      {children ? <p className={cn(k.lead, "mt-5 max-w-prose")}>{children}</p> : null}
    </div>
  );
}

export function SectionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={siteButton({ variant: "ghost", className: "mt-8 self-start" })}>
      {children}
      <Icon name="arrow" />
    </Link>
  );
}

export type MomentCaptionProps = {
  title: ReactNode;
  children: ReactNode;
  titleAs?: "h3" | "p";
  titleId?: string;
  otto?: ReactNode;
};

export function MomentCaption({
  title,
  children,
  titleAs: Title = "p",
  titleId,
  otto,
}: MomentCaptionProps) {
  const name = (
    <Title id={titleId} className="text-lg/7 font-semibold tracking-[-0.015em] text-ink">
      {title}
    </Title>
  );
  return (
    <div className="mt-6 grid gap-2 sm:grid-cols-2 sm:gap-8">
      {otto ? (
        <div className="flex items-center gap-3">
          <span aria-hidden className="shrink-0">
            {otto}
          </span>
          {name}
        </div>
      ) : (
        name
      )}
      <p className="text-[15px]/[1.6] text-muted">{children}</p>
    </div>
  );
}
