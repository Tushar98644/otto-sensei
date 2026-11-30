import { useSyncExternalStore } from "react";
import { readItem, writeItem } from "@/lib/browser-storage";
import type { JobLayout } from "./job-filters";

export const JOBS_LAYOUT_KEY = "otto-jobs-layout-v1";
const WIDE = "(min-width: 80rem)";

// Wide screens open on the list beside the map, like the home page; the person's own pick wins.
function preferredLayout(): JobLayout {
  const saved = readItem(JOBS_LAYOUT_KEY);
  if (saved === "list" || saved === "map") return saved;
  return window.matchMedia(WIDE).matches ? "map" : "list";
}

function onWidthChange(callback: () => void): () => void {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function usePreferredLayout(): JobLayout {
  return useSyncExternalStore(onWidthChange, preferredLayout, () => "list");
}

export function keepLayout(layout: JobLayout): void {
  writeItem(JOBS_LAYOUT_KEY, layout);
}
