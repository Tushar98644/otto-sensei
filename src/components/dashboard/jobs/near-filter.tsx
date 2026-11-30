"use client";

import {
  Globe,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Search,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useId, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { useFormat, useLocale, useMessages } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { api } from "@/lib/api/client";
import { COUNTRY_CODES, countryName } from "@/lib/eligibility/places";
import { regionNamesFor, type RegionName } from "@/lib/job-feed/looking-for";
import { NEAR_KM, type AreaOption, type CityOption, type NearKm } from "@/lib/job-feed/types";
import { POINT_KM, type FilterMemory, type Point } from "./filter-memory";
import { locate } from "./geolocate";
import { areaLabel, cityLabel } from "./view";

const TYPING_PAUSE_MS = 200;
const COUNTRIES_SHOWN = 2;

type Results =
  { query: string; cities: CityOption[]; areas: AreaOption[] } | { query: string; error: true };

type Place = Pick<FilterMemory, "nearCity" | "area" | "nearKm">;

type LocationFilterProps = {
  city: CityOption | null;
  area: AreaOption | null;
  km: NearKm | null;
  point: Point | null;
  onChange: (patch: Partial<Place>) => void;
  onPoint: (point: Point | null) => void;
  // A country is the Looking for line's place, so picking one changes that line.
  onCountry: ((code: string) => void) | null;
};

export function useRegionName() {
  const locale = useLocale();
  return useMemo(() => regionNamesFor(locale), [locale]);
}

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

// Countries whose name, in the reader's words or in English, starts with what was typed.
function countriesFor(typed: string, regionName: RegionName | undefined): string[] {
  const key = plain(typed);
  if (key.length < 2) return [];
  return COUNTRY_CODES.filter((code) =>
    [regionName?.(code), countryName(code)].some((name) => name && plain(name).startsWith(key)),
  ).slice(0, COUNTRIES_SHOWN);
}

type Option = { key: string; label: string; kind: string; icon: LucideIcon; pick: () => void };

export function LocationFilter({
  city,
  area,
  km,
  point,
  onChange,
  onPoint,
  onCountry,
}: LocationFilterProps) {
  const { filters: t } = useMessages("jobs");
  const format = useFormat();
  const regionName = useRegionName();
  const ids = useId();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Results | null>(null);
  const [locating, setLocating] = useState(false);
  const [denied, setDenied] = useState(false);
  const typed = query.trim();

  useEffect(() => {
    if (typed.length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      api
        .searchCities(typed, controller.signal)
        .then((res) => setResults({ query: typed, cities: res.cities, areas: res.areas ?? [] }))
        .catch(() => {
          if (!controller.signal.aborted) setResults({ query: typed, error: true });
        });
    }, TYPING_PAUSE_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [typed]);

  function findMe() {
    setLocating(true);
    setDenied(false);
    locate()
      .then((found) => {
        onPoint(found);
        onChange({ nearCity: null, area: null, nearKm: km ?? POINT_KM });
      })
      .catch(() => setDenied(true))
      .finally(() => setLocating(false));
  }

  function pick(patch: Partial<Place>) {
    onPoint(null);
    onChange({ nearCity: null, area: null, nearKm: null, ...patch });
    setQuery("");
  }

  const current = typed.length >= 2 && results?.query === typed ? results : null;
  const searching = typed.length >= 2 && current === null;
  const chosen = point
    ? t.yourLocation
    : city
      ? cityLabel(city, regionName)
      : area
        ? areaLabel(area, regionName)
        : null;
  const options: Option[] =
    current && !("error" in current)
      ? [
          ...(onCountry ? countriesFor(typed, regionName) : []).map((code) => ({
            key: `c:${code}`,
            label: regionName?.(code) ?? countryName(code),
            kind: t.placeKinds.country,
            icon: Globe,
            pick: () => {
              pick({});
              onCountry?.(code);
            },
          })),
          ...current.areas.map((option) => ({
            key: `a:${option.country}.${option.admin}`,
            label: areaLabel(option, regionName),
            kind: t.placeKinds.area,
            icon: MapIcon,
            pick: () => pick({ area: option }),
          })),
          ...current.cities.map((option) => ({
            key: `p:${option.id}`,
            label: cityLabel(option, regionName),
            kind: t.placeKinds.city,
            icon: MapPin,
            pick: () => pick({ nearCity: option }),
          })),
        ]
      : [];
  // Only a city or the person's own spot has a middle to measure from; near me always measures.
  const measured = point !== null || city !== null;

  return (
    <div className="flex flex-col gap-1.5 sm:col-span-2">
      <div className="flex flex-wrap items-end gap-2">
        <div className="flex min-w-56 flex-1 flex-col gap-1.5">
          <Label htmlFor={chosen ? undefined : `${ids}-city`}>{t.near}</Label>
          {chosen ? (
            <span className="inline-flex h-10 min-w-0 items-center gap-1.5 rounded-xl bg-surface pr-1 pl-3 text-sm text-ink shadow-[inset_0_0_0_1px_var(--line)]">
              {point ? (
                <LocateFixed aria-hidden className="size-4 shrink-0 text-muted" />
              ) : (
                <MapPin aria-hidden className="size-4 shrink-0 text-muted" />
              )}
              <span className="min-w-0 flex-1 truncate">{chosen}</span>
              <button
                type="button"
                aria-label={fmt(t.remove, { place: chosen })}
                onClick={() => pick({})}
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-ink/6 hover:text-ink"
              >
                <X aria-hidden className="size-4" />
              </button>
            </span>
          ) : (
            <div className="relative min-w-0">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted"
              />
              <Input
                id={`${ids}-city`}
                type="search"
                value={query}
                maxLength={60}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.cityPlaceholder}
                aria-label={t.cityLabel}
                aria-controls={`${ids}-cities`}
                autoComplete="off"
                spellCheck={false}
                className="pl-10"
              />
            </div>
          )}
        </div>
        {measured ? (
          <div className="flex w-full flex-col gap-1.5 sm:w-44">
            <Label htmlFor={`${ids}-km`}>{t.within}</Label>
            <Select
              id={`${ids}-km`}
              value={km === null ? (point ? String(POINT_KM) : "") : String(km)}
              onChange={(event) => {
                const value = Number(event.target.value);
                onChange({
                  nearKm: (NEAR_KM as readonly number[]).includes(value) ? (value as NearKm) : null,
                });
              }}
            >
              {point ? null : <option value="">{t.anyDistance}</option>}
              {NEAR_KM.map((value) => (
                <option key={value} value={value}>
                  {fmt(t.withinKm, { count: format.number(value) })}
                </option>
              ))}
            </Select>
          </div>
        ) : null}
        {point ? null : (
          <Button
            variant="secondary"
            loading={locating}
            onClick={findMe}
            className="shrink-0 max-sm:w-full"
          >
            <LocateFixed aria-hidden />
            {t.useLocation}
          </Button>
        )}
      </div>
      {chosen ? null : (
        <div id={`${ids}-cities`} aria-live="polite" className="empty:hidden">
          {searching ? (
            <p className="flex items-center gap-2 py-2 text-sm text-muted">
              <Spinner className="size-4" /> {t.citySearching}
            </p>
          ) : current && "error" in current ? (
            <p className="py-2 text-sm text-muted">{t.cityFailed}</p>
          ) : current && options.length === 0 ? (
            <p className="py-2 text-sm text-muted">{t.cityNone}</p>
          ) : current ? (
            <ul className="flex flex-col gap-0.5">
              {options.map((option) => (
                <li key={option.key}>
                  <button
                    type="button"
                    onClick={option.pick}
                    className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-ink transition-colors hover:bg-ink/5 focus-visible:bg-ink/5 focus-visible:outline-hidden"
                  >
                    <option.icon aria-hidden className="size-4 shrink-0 text-subtle" />
                    <span className="min-w-0 flex-1 truncate">{option.label}</span>
                    <span className="shrink-0 text-xs text-subtle">{option.kind}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      )}
      {locating ? (
        <p role="status" className="text-xs/5 text-muted">
          {t.locating}
        </p>
      ) : null}
      {denied ? (
        <p role="alert" className="text-xs/5 text-fail-ink">
          {t.locationOff}
        </p>
      ) : null}
      <p className="text-xs/5 text-subtle">{t.nearHint}</p>
    </div>
  );
}
