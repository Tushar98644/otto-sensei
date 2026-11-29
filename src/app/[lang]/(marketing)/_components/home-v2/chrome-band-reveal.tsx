"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Unfills a form that starts below the fold, then marks it "in" so its fields tick in once it scrolls into view; returns the cleanup.
export function revealOnScroll(form: HTMLElement): (() => void) | undefined {
  if (typeof IntersectionObserver === "undefined") return undefined;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
  if (form.getBoundingClientRect().top < window.innerHeight) return undefined;
  form.dataset.reveal = "armed";
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      form.dataset.reveal = "in";
      observer.disconnect();
    },
    { threshold: 0.35 },
  );
  observer.observe(form);
  return () => {
    observer.disconnect();
    delete form.dataset.reveal;
  };
}

// The server draws the form filled, so without JavaScript or with reduced motion it stays that way.
export function ChromeBandReveal({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? revealOnScroll(ref.current) : undefined), []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
