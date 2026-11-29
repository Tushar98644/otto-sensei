import { getImageProps } from "next/image";
import {
  SHOT_HEIGHTS,
  SHOT_WIDTH,
  shotLoader,
  shotSrc,
  type PortfolioShotId,
} from "@/components/portfolio/portfolio-shot-data";
import k from "@/components/site-v2/kit.module.css";
import { PORTFOLIO_TEMPLATE_INFO } from "@/lib/portfolio/templates";
import { cn } from "@/lib/utils";

// The full saved picture (the top of each design), unlike the home page's panning frame.
export function DesignShot({
  id,
  alt,
  text,
  sizes,
}: {
  id: PortfolioShotId;
  alt: string;
  text: string;
  sizes: string;
}) {
  const info = PORTFOLIO_TEMPLATE_INFO[id];
  const { props } = getImageProps({
    src: shotSrc(id),
    loader: shotLoader(id),
    width: SHOT_WIDTH,
    height: SHOT_HEIGHTS[id],
    sizes,
    alt,
    className: "h-auto w-full",
  });
  return (
    <figure className="flex flex-col gap-5">
      <div className={cn(k.pnl, "p-2 sm:p-3")}>
        <div
          className="overflow-hidden rounded-[10px] shadow-(--sh-2) ring-1 ring-(--line)"
          style={{ backgroundColor: info.colors.background }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- next/image's own props, without its client runtime */}
          <img {...props} alt={alt} />
        </div>
      </div>
      <figcaption className="flex flex-col gap-1">
        <p className="text-[17px]/7 font-semibold tracking-[-0.015em] text-ink">{info.name}</p>
        <p className={k.cbd}>{text}</p>
      </figcaption>
    </figure>
  );
}
