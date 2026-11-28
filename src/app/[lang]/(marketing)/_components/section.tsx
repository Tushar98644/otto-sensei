import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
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

export const SECTION_TITLE_CLASSES =
  "font-display text-4xl/10 font-normal tracking-tight text-ink sm:text-5xl/13";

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
      {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
      <h2 id={id} className={SECTION_TITLE_CLASSES}>
        {title}
      </h2>
      {children ? (
        <p className="mt-4 max-w-prose text-lg/7 text-muted sm:text-xl/8">{children}</p>
      ) : null}
    </div>
  );
}

export type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  // For a link that leaves the site: the words a screen reader hears after it, like "(opens in a new tab)".
  newTab?: string;
  className?: string;
};

// A text link with an arrow, padded to a 44px tap target without moving the text around it.
export function ArrowLink({ href, children, newTab, className }: ArrowLinkProps) {
  const classes = cn(
    "group -my-2.5 inline-flex items-center gap-1.5 py-2.5 text-base/6 font-medium text-primary decoration-1 underline-offset-4 hover:underline",
    className,
  );
  const arrow =
    "size-4 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none";
  if (newTab) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <ArrowUpRight aria-hidden className={arrow} />
        <span className="sr-only">{newTab}</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      <ArrowRight aria-hidden className={arrow} />
    </Link>
  );
}
