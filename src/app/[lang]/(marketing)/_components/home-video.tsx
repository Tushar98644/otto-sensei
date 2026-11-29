"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type HomeVideoProps = {
  // <src>.mp4 and <src>.webp (the poster) in public/home.
  src: string;
  width: number;
  height: number;
  labels: { play: string; pause: string };
};

type NetworkInfo = { saveData?: boolean };

function stillPreferred(): boolean {
  const connection = (navigator as Navigator & { connection?: NetworkInfo }).connection;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData === true
  );
}

// A muted loop that loads nothing until it's near the screen, plays only while mostly in view, and waits for Play with reduced motion or Data Saver.
export function HomeVideo({ src, width, height, labels }: HomeVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [still, setStill] = useState(true);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    setStill(stillPreferred());
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          nearby.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    const inView = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      {
        threshold: 0.35,
      },
    );
    const hidden = () => setShown(!document.hidden);
    nearby.observe(video);
    inView.observe(video);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      nearby.disconnect();
      inView.disconnect();
      document.removeEventListener("visibilitychange", hidden);
    };
  }, []);

  const loaded = near && (!still || started);
  const wanted = loaded && visible && shown && !paused;

  useEffect(() => {
    const video = ref.current;
    if (!video || !loaded) return;
    if (wanted) void video.play().catch(() => {});
    else video.pause();
  }, [loaded, wanted]);

  function toggle() {
    if (playing) {
      setPaused(true);
      return;
    }
    setPaused(false);
    setStarted(true);
  }

  return (
    <div className="group/video relative">
      <video
        ref={ref}
        aria-hidden
        muted
        loop
        playsInline
        preload={loaded ? "auto" : "none"}
        poster={near ? `${src}.webp` : undefined}
        width={width}
        height={height}
        style={{ aspectRatio: `${width} / ${height}` }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block h-auto w-full object-contain"
      >
        {loaded ? <source src={`${src}.mp4`} type="video/mp4" /> : null}
      </video>
      <button
        type="button"
        aria-label={playing ? labels.pause : labels.play}
        onClick={toggle}
        className={cn(
          "absolute right-3 bottom-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/85 text-ink shadow-control ring-1 ring-ink/10 backdrop-blur-sm transition-opacity duration-150",
          still && !started
            ? "h-8 px-3 text-sm font-medium"
            : "size-8 pointer-coarse:size-11 pointer-coarse:opacity-80",
          playing &&
            "pointer-fine:opacity-0 pointer-fine:group-focus-within/video:opacity-100 pointer-fine:group-hover/video:opacity-100",
        )}
      >
        {playing ? (
          <Pause aria-hidden className="size-3.5" />
        ) : (
          <Play aria-hidden className="size-3.5" />
        )}
        {still && !started ? labels.play : null}
      </button>
    </div>
  );
}
