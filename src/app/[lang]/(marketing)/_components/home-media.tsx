import { getImageProps } from "next/image";
import { cn } from "@/lib/utils";

// Files in public/home, <name>-<width>.avif and .webp, from real screens of example.com test accounts; width and height are the largest file's.
export type HomeStill = { name: string; width: number; height: number; widths: readonly number[] };

export const HOME_STILLS = {
  hero: { name: "hero-studio", width: 2048, height: 1280, widths: [1024, 1536, 2048] },
  heroPhone: { name: "hero-studio-phone", width: 780, height: 1688, widths: [390, 780] },
  checkSee: { name: "check-see", width: 960, height: 1243, widths: [320, 640, 960] },
  checkReads: { name: "check-reads", width: 1080, height: 1236, widths: [320, 640, 1080] },
  lineFixAnswered: { name: "line-fix-answered", width: 780, height: 1688, widths: [260, 520, 780] },
  lineFixResult: { name: "line-fix-result", width: 780, height: 1688, widths: [260, 520, 780] },
  match: { name: "chrome-match", width: 1280, height: 800, widths: [640, 960, 1280] },
  fill: { name: "chrome-fill", width: 1920, height: 1200, widths: [640, 960, 1280, 1920] },
  inbox: { name: "inbox-board", width: 1920, height: 1200, widths: [640, 960, 1280, 1920] },
  portfolioPaper: { name: "portfolio-paper", width: 860, height: 1864, widths: [240, 480, 860] },
  portfolioGazette: {
    name: "portfolio-gazette",
    width: 860,
    height: 1864,
    widths: [240, 480, 860],
  },
} as const satisfies Record<string, HomeStill>;

// Muted loops in public/home: <src>.mp4 with a <src>.webp poster.
export type HomeClip = { src: string; width: number; height: number };

export const HOME_CLIPS = {
  jobs: { src: "/home/jobs", width: 1600, height: 1000 },
  interview: { src: "/home/interview-prep", width: 1440, height: 1080 },
} as const satisfies Record<string, HomeClip>;

function fileFor(still: HomeStill, ext: "avif" | "webp") {
  return ({ width }: { width: number }) =>
    `/home/${still.name}-${still.widths.find((w) => w >= width) ?? still.width}.${ext}`;
}

function props(still: HomeStill, alt: string, sizes: string, ext: "avif" | "webp", eager: boolean) {
  return getImageProps({
    src: `/home/${still.name}-${still.width}.${ext}`,
    width: still.width,
    height: still.height,
    sizes,
    alt,
    loader: fileFor(still, ext),
    ...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {}),
  }).props;
}

export type ShotProps = {
  still: HomeStill;
  alt: string;
  sizes: string;
  // A phone-sized screen of the same view, for screens under 640px.
  phone?: { still: HomeStill; sizes: string };
  eager?: boolean;
  className?: string;
};

// next/image's markup without its client runtime: AVIF first, then WebP, never cropped.
export function Shot({ still, alt, sizes, phone, eager = false, className }: ShotProps) {
  const img = props(still, alt, sizes, "webp", eager);
  const avif = props(still, alt, sizes, "avif", eager);
  const small = phone
    ? {
        avif: props(phone.still, alt, phone.sizes, "avif", eager),
        webp: props(phone.still, alt, phone.sizes, "webp", eager),
      }
    : null;
  return (
    <picture>
      {small ? (
        <>
          <source
            media="(max-width: 639px)"
            type="image/avif"
            srcSet={small.avif.srcSet}
            sizes={small.avif.sizes}
          />
          <source
            media="(max-width: 639px)"
            type="image/webp"
            srcSet={small.webp.srcSet}
            sizes={small.webp.sizes}
          />
        </>
      ) : null}
      <source type="image/avif" srcSet={avif.srcSet} sizes={avif.sizes} />
      <img {...img} alt={alt} className={cn("block h-auto w-full", className)} />
    </picture>
  );
}

// The white frame every real screen sits in.
export const FRAME = "overflow-hidden rounded-md bg-surface shadow-frame sm:rounded-[10px]";

// The sage plate behind each screen: a hairline inside, no outer shadow.
export const PLATE =
  "rounded-2xl bg-plate p-3 shadow-[inset_0_0_0_1px_var(--color-plate-line)] sm:rounded-[20px] sm:p-8 xl:rounded-3xl xl:p-10";
