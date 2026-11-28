import { getImageProps } from "next/image";
import {
  SHOT_HEIGHTS,
  SHOT_WIDTH,
  shotLoader,
  shotSrc,
  type PortfolioShotId,
} from "@/components/portfolio/portfolio-shot-data";
import { PORTFOLIO_TEMPLATE_INFO } from "@/lib/portfolio/templates";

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
    <figure className="flex flex-col gap-4">
      <div
        className="overflow-hidden rounded-xl ring-1 ring-border"
        style={{ backgroundColor: info.colors.background }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image's own props, without its client runtime */}
        <img {...props} alt={alt} />
      </div>
      <figcaption>
        <p className="text-base/7 font-medium text-ink">{info.name}</p>
        <p className="text-sm/6 text-pretty text-muted">{text}</p>
      </figcaption>
    </figure>
  );
}
