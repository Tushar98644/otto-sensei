"use client";

import { skipToken, useQuery } from "@tanstack/react-query";
import { LocateFixed } from "lucide-react";
import maplibregl, { type GeoJSONSource, type MapLayerMouseEvent } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { errorMessage } from "@/components/account/errors";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { companyKey } from "@/components/ui/company-mark";
import { Spinner } from "@/components/ui/spinner";
import { useFormat, useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { api } from "@/lib/api/client";
import type { JobMatchesRequestBody } from "@/lib/api/types";
import type { MapPin } from "@/lib/job-feed/types";
import { useAppQueryClient } from "@/lib/queries/client";
import { cn } from "@/lib/utils";
import { locate } from "./geolocate";
import { serverFocus, type JobFocus } from "./job-focus";
import styles from "./jobs-map.module.css";
import { LAND, tintStyle } from "./map-tint";
import { useRegionName } from "./near-filter";
import { cityLabel, MAP_PANEL_HEIGHT } from "./view";

// OpenFreeMap: free vector tiles with no key (docs/third-party-notices.md, "Map").
const STYLE_URL = "https://tiles.openfreemap.org/styles/positron";
// The site-v2 tokens (--ink, --accent, --surface) and a soft slate: MapLibre paints can't read CSS variables.
const INK = "#0b120f";
const SLATE = "#8593a0";
const ACCENT = "#1a9a5e";
const SURFACE = "#ffffff";
const LISTED = 12;
// Numbered pins for the list's first companies; more would crowd one city.
const RANKED = 10;
const TIP_OFFSET = { rank: 18, dot: 10 };
const MAP_STALE_MS = 5 * 60_000;

// What the map needs of each job in the list beside it.
export type MapJob = { id: string; company: string; title: string; location: string };

type JobsMapProps = {
  userId: string;
  body: Omit<JobMatchesRequestBody, "view" | "page"> | null;
  onCompany: (name: string) => void;
  // The list's jobs in order, the first at rank `firstRank`; their companies get numbered pins.
  jobs?: readonly MapJob[];
  firstRank?: number;
  focus?: JobFocus;
  onPick?: (jobId: string) => void;
};

type PinProps = { name: string; roles: number; hiring: boolean; place: string };

type Ranked = { pin: MapPin; rank: number; jobIds: string[] };

const NO_FOCUS: Pick<JobFocus, "get" | "subscribe"> = {
  get: serverFocus,
  subscribe: () => () => {},
};

function featuresOf(pins: readonly MapPin[], place: (pin: MapPin) => string) {
  return {
    type: "FeatureCollection" as const,
    features: pins.map((pin) => ({
      type: "Feature" as const,
      geometry: { type: "Point" as const, coordinates: [pin.lng, pin.lat] },
      properties: { name: pin.name, roles: pin.roles, hiring: pin.hiring, place: place(pin) },
    })),
  };
}

// Each listed job's company pin (the one in its city, else its biggest), numbered by its best-placed job.
function rankPins(pins: readonly MapPin[], jobs: readonly MapJob[], firstRank: number) {
  const byCompany = new Map<string, MapPin[]>();
  for (const pin of pins) {
    const key = companyKey(pin.name);
    const list = byCompany.get(key);
    if (list) list.push(pin);
    else byCompany.set(key, [pin]);
  }
  const ranked: Ranked[] = [];
  const atPin = new Map<MapPin, Ranked>();
  const byJob = new Map<string, Ranked>();
  jobs.forEach((job, index) => {
    const options = byCompany.get(companyKey(job.company));
    if (!options) return;
    const place = job.location.toLowerCase();
    const pin =
      options.find((option) => place.includes(option.city.name.toLowerCase())) ??
      options.reduce((best, option) => (option.roles > best.roles ? option : best));
    let entry = atPin.get(pin);
    if (!entry) {
      if (ranked.length >= RANKED) return;
      entry = { pin, rank: firstRank + index, jobIds: [] };
      atPin.set(pin, entry);
      ranked.push(entry);
    }
    entry.jobIds.push(job.id);
    byJob.set(job.id, entry);
  });
  return { ranked, byJob };
}

function tipBox(title: string, line: string): HTMLElement {
  const box = document.createElement("div");
  const name = document.createElement("b");
  name.textContent = title;
  const rest = document.createElement("span");
  rest.textContent = line;
  box.append(name, rest);
  return box;
}

export default function JobsMap({
  userId,
  body,
  onCompany,
  jobs = [],
  firstRank = 1,
  focus,
  onPick,
}: JobsMapProps) {
  const t = useMessages("jobs");
  const format = useFormat();
  const regionName = useRegionName();
  const client = useAppQueryClient();
  const holder = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const tipRef = useRef<maplibregl.Popup | null>(null);
  const markersRef = useRef(new Map<Ranked, maplibregl.Marker>());
  // While a company dot is hovered its own tip shows; leaving it brings the row's tip back.
  const onDot = useRef(false);
  const showActive = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const [locating, setLocating] = useState(false);
  const [denied, setDenied] = useState(false);
  const pick = useRef(onCompany);
  const pickJob = useRef(onPick);
  useEffect(() => {
    pick.current = onCompany;
    pickJob.current = onPick;
  });
  const store = focus ?? NO_FOCUS;
  const pointed = useSyncExternalStore(store.subscribe, store.get, serverFocus);
  const activeId = pointed.hover ?? pointed.picked ?? jobs[0]?.id ?? null;
  const picked = pointed.hover === null && pointed.picked !== null;

  const query = useQuery(
    {
      queryKey: ["job-map", userId, body],
      queryFn: body ? ({ signal }) => api.jobMap(body, signal) : skipToken,
      staleTime: MAP_STALE_MS,
    },
    client,
  );
  const data = query.data ?? null;
  const geojson = useMemo(
    () => featuresOf(data?.pins ?? [], (pin) => cityLabel(pin.city, regionName)),
    [data, regionName],
  );
  const ranked = useMemo(
    () => rankPins(data?.pins ?? [], jobs, firstRank),
    [data, jobs, firstRank],
  );
  const words = t.map.controls;

  useEffect(() => {
    const element = holder.current;
    if (!element) return;
    const map = new maplibregl.Map({
      container: element,
      center: [10, 30],
      zoom: 1.4,
      attributionControl: { compact: true },
      cooperativeGestures: true,
      locale: {
        "NavigationControl.ZoomIn": words.zoomIn,
        "NavigationControl.ZoomOut": words.zoomOut,
        "AttributionControl.ToggleAttribution": words.attribution,
        "CooperativeGesturesHandler.WindowsHelpText": words.ctrlScroll,
        "CooperativeGesturesHandler.MacHelpText": words.cmdScroll,
        "CooperativeGesturesHandler.MobileHelpText": words.twoFingers,
      },
    });
    map.setStyle(STYLE_URL, { transformStyle: tintStyle });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    mapRef.current = map;
    const tip = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: TIP_OFFSET.dot,
      maxWidth: "260px",
      className: styles.tip,
    });
    tipRef.current = tip;
    map.on("load", () => {
      map.addSource("companies", {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] },
        cluster: true,
        clusterRadius: 44,
        clusterMaxZoom: 11,
        clusterProperties: { roles: ["+", ["get", "roles"]] },
      });
      // White counts in a green ring with a soft shadow, so the numbered pins stay the darkest marks.
      map.addLayer({
        id: "cluster-shadow",
        type: "circle",
        source: "companies",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": INK,
          "circle-opacity": 0.12,
          "circle-blur": 0.6,
          "circle-translate": [0, 2],
          "circle-radius": ["step", ["get", "point_count"], 17, 10, 20, 50, 24, 200, 28],
        },
      });
      map.addLayer({
        id: "clusters",
        type: "circle",
        source: "companies",
        filter: ["has", "point_count"],
        paint: {
          "circle-color": SURFACE,
          "circle-stroke-color": ACCENT,
          "circle-stroke-width": 1.5,
          "circle-radius": ["step", ["get", "point_count"], 14, 10, 17, 50, 21, 200, 25],
        },
      });
      map.addLayer({
        id: "cluster-count",
        type: "symbol",
        source: "companies",
        filter: ["has", "point_count"],
        layout: {
          "text-field": ["get", "point_count_abbreviated"],
          "text-font": ["Noto Sans Bold"],
          "text-size": 12,
        },
        paint: { "text-color": INK },
      });
      // Hiring now in the accent, like the home page's fresh pins; the rest a quiet slate.
      map.addLayer({
        id: "company",
        type: "circle",
        source: "companies",
        filter: ["!", ["has", "point_count"]],
        paint: {
          "circle-color": ["case", ["get", "hiring"], ACCENT, SLATE],
          "circle-stroke-color": SURFACE,
          "circle-stroke-width": 2.5,
          "circle-radius": ["interpolate", ["linear"], ["get", "roles"], 1, 5, 10, 7, 50, 9],
        },
      });
      setReady(true);
    });
    map.on("click", "clusters", (event: MapLayerMouseEvent) => {
      const feature = event.features?.[0];
      const id = feature?.properties?.cluster_id as number | undefined;
      if (!feature || id === undefined || feature.geometry.type !== "Point") return;
      const center = feature.geometry.coordinates as [number, number];
      void (map.getSource("companies") as GeoJSONSource)
        .getClusterExpansionZoom(id)
        .then((zoom) => map.easeTo({ center, zoom }));
    });
    map.on("click", "company", (event: MapLayerMouseEvent) => {
      const name = event.features?.[0]?.properties?.name;
      if (typeof name === "string") pick.current(name);
    });
    map.on("mouseenter", "company", (event: MapLayerMouseEvent) => {
      map.getCanvas().style.cursor = "pointer";
      const feature = event.features?.[0];
      if (!feature || feature.geometry.type !== "Point") return;
      const props = feature.properties as PinProps;
      onDot.current = true;
      tip
        .setOffset(TIP_OFFSET.dot)
        .setLngLat(feature.geometry.coordinates as [number, number])
        .setDOMContent(
          tipBox(props.name, `${format.plural(t.map.here, Number(props.roles))} · ${props.place}`),
        )
        .addTo(map);
    });
    map.on("mouseleave", "company", () => {
      map.getCanvas().style.cursor = "";
      onDot.current = false;
      showActive.current();
    });
    for (const layer of ["clusters"]) {
      map.on("mouseenter", layer, () => (map.getCanvas().style.cursor = "pointer"));
      map.on("mouseleave", layer, () => (map.getCanvas().style.cursor = ""));
    }
    return () => {
      tip.remove();
      map.remove();
      mapRef.current = null;
      tipRef.current = null;
      setReady(false);
    };
    // The map is made once; its words and handlers are read through refs and state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map) return;
    (map.getSource("companies") as GeoJSONSource | undefined)?.setData(geojson);
    // Framed on the list's own companies when there are a few, else on every pin.
    const framed =
      ranked.ranked.length >= 2
        ? ranked.ranked.map(({ pin }) => [pin.lng, pin.lat] as [number, number])
        : geojson.features.map((feature) => feature.geometry.coordinates as [number, number]);
    if (framed.length === 0) return;
    const bounds = new maplibregl.LngLatBounds();
    for (const point of framed) bounds.extend(point);
    // More room on top for the tip over the highest pin, and below for the map's credits.
    map.fitBounds(bounds, {
      padding: { top: 88, bottom: 80, left: 48, right: 56 },
      maxZoom: 9,
      duration: 600,
    });
  }, [ready, geojson, ranked]);

  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map) return;
    const made = new Map<Ranked, maplibregl.Marker>();
    // Added last to first, so the best match sits on top where pins touch.
    for (const entry of [...ranked.ranked].reverse()) {
      // MapLibre moves the outer element; the pin inside grows, so a scale never touches that move.
      const element = document.createElement("div");
      element.setAttribute("aria-hidden", "true");
      const dot = document.createElement("span");
      dot.className = styles.rank ?? "";
      dot.textContent = format.number(entry.rank);
      element.append(dot);
      element.addEventListener("click", (event) => {
        event.stopPropagation();
        const first = entry.jobIds[0];
        if (first) pickJob.current?.(first);
      });
      const marker = new maplibregl.Marker({ element })
        .setLngLat([entry.pin.lng, entry.pin.lat])
        .addTo(map);
      made.set(entry, marker);
    }
    markersRef.current = made;
    return () => {
      for (const marker of made.values()) marker.remove();
      markersRef.current = new Map();
    };
  }, [ready, ranked, format]);

  // The tip names the row being pointed at, over its company's pin, as on the home page.
  useEffect(() => {
    const map = mapRef.current;
    const tip = tipRef.current;
    if (!ready || !map || !tip) return;
    const entry = activeId ? (ranked.byJob.get(activeId) ?? null) : null;
    const job = jobs.find((item) => item.id === activeId);
    for (const [pinEntry, marker] of markersRef.current) {
      const element = marker.getElement();
      element.firstElementChild?.toggleAttribute("data-active", pinEntry === entry);
      element.style.zIndex = pinEntry === entry ? "1" : "";
    }
    const apply = () => {
      if (!entry || !job) {
        tip.remove();
        return;
      }
      tip
        .setOffset(TIP_OFFSET.rank)
        .setLngLat([entry.pin.lng, entry.pin.lat])
        .setDOMContent(tipBox(job.company, job.title))
        .addTo(map);
    };
    showActive.current = apply;
    if (!onDot.current) apply();
    if (entry && picked && !map.getBounds().contains([entry.pin.lng, entry.pin.lat])) {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      map.easeTo({ center: [entry.pin.lng, entry.pin.lat], duration: still ? 0 : 500 });
    }
  }, [ready, ranked, jobs, activeId, picked]);

  function goToMe() {
    setLocating(true);
    setDenied(false);
    locate()
      .then((point) => mapRef.current?.flyTo({ center: [point.lng, point.lat], zoom: 9 }))
      .catch(() => setDenied(true))
      .finally(() => setLocating(false));
  }

  const top = [...(data?.pins ?? [])].sort((a, b) => b.roles - a.roles).slice(0, LISTED);

  return (
    <section aria-label={t.map.label} className="flex min-w-0 flex-col gap-3 xl:sticky xl:top-8">
      {query.isError ? (
        <Alert
          variant="error"
          title={t.map.failed}
          action={
            <Button variant="secondary" size="sm" onClick={() => void query.refetch()}>
              {t.map.tryAgain}
            </Button>
          }
        >
          {errorMessage(query.error)}
        </Alert>
      ) : null}
      <div className="flex flex-col overflow-hidden rounded-[20px] border border-border bg-surface shadow-(--sh-1)">
        <div className={cn("relative", MAP_PANEL_HEIGHT)}>
          <div ref={holder} className={cn(styles.map, "size-full")} style={{ background: LAND }} />
          <Button
            variant="secondary"
            size="sm"
            loading={locating}
            onClick={goToMe}
            className="absolute top-3 left-3 z-10 h-8 px-2.5 text-[0.8125rem] shadow-(--sh-2)"
          >
            <LocateFixed aria-hidden />
            {t.map.myLocation}
          </Button>
        </div>
        <div className="flex flex-col gap-0.5 border-t border-border px-4 py-3">
          <p className="text-xs/5 text-muted" aria-live="polite">
            {query.isPending && body ? (
              <span className="inline-flex items-center gap-2">
                <Spinner className="size-3.5" />
                {t.map.loading}
              </span>
            ) : data && data.placed > 0 ? (
              fmt(t.map.placed, {
                placed: format.number(data.placed),
                openings: format.number(data.openings),
              })
            ) : data ? (
              t.map.none
            ) : null}
          </p>
          <p className="text-[11px]/4 text-subtle">{t.map.credit}</p>
        </div>
      </div>
      {denied ? (
        <p role="alert" className="text-xs/5 text-fail-ink">
          {t.filters.locationOff}
        </p>
      ) : null}
      {/* Beside the list the rows do this job; on its own the map lists its biggest companies. */}
      {top.length > 0 ? (
        <section className="flex flex-col gap-2 xl:hidden">
          <h3 className="text-sm font-semibold text-ink">{t.map.most}</h3>
          <ul className="grid gap-1 sm:grid-cols-2">
            {top.map((pin) => (
              <li key={`${pin.name}-${pin.lat}-${pin.lng}`}>
                <button
                  type="button"
                  onClick={() => onCompany(pin.name)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-ink/5 focus-visible:bg-ink/5 focus-visible:outline-hidden"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-medium text-ink">
                      <span className="sr-only">{fmt(t.map.see, { company: pin.name })}</span>
                      <span aria-hidden>{pin.name}</span>
                    </span>
                    <span className="truncate text-xs/5 text-muted">
                      {cityLabel(pin.city, regionName)}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-muted tabular-nums">
                    {format.plural(t.map.here, pin.roles)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </section>
  );
}
