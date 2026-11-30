import {
  DEFAULT_FILTERS,
  NEAR_KM,
  WORK_MODES,
  type AreaOption,
  type CityOption,
  type JobFilters,
  type NearKm,
  type WorkMode,
} from "@/lib/job-feed/types";

export type FilterMemory = {
  q: string;
  postedWithin: JobFilters["postedWithin"];
  eligibleOnly: boolean;
  resumeId: string | null;
  workMode: WorkMode | null;
  hiring: boolean;
  // A city or a state is kept; the person's own location never is (it lives in the page while it's open).
  nearCity: CityOption | null;
  area: AreaOption | null;
  // How far from the city or from the person; none keeps the city's own jobs.
  nearKm: NearKm | null;
};

// "Near me" always measures a distance; this is it until the person picks another.
export const POINT_KM: NearKm = 25;

export const NO_MEMORY: FilterMemory = {
  q: "",
  postedWithin: null,
  eligibleOnly: false,
  resumeId: null,
  workMode: null,
  hiring: false,
  nearCity: null,
  area: null,
  nearKm: null,
};

// Kept in step with JobFiltersSchema's longest search.
const QUERY_CHARS = 100;
const ID_CHARS = 64;
const NAME_CHARS = 200;

const text = (value: unknown, max: number) =>
  typeof value === "string" && value.length <= max ? value : null;

function cityOf(raw: unknown): CityOption | null {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Record<string, unknown>;
  const id = value.id;
  const name = text(value.name, NAME_CHARS);
  const country = text(value.country, 2);
  const admin = text(value.admin, 20);
  if (typeof id !== "number" || !Number.isSafeInteger(id) || id <= 0) return null;
  return name && country !== null && admin !== null ? { id, name, country, admin } : null;
}

function areaOf(raw: unknown): AreaOption | null {
  if (!raw || typeof raw !== "object") return null;
  const value = raw as Record<string, unknown>;
  const name = text(value.name, NAME_CHARS);
  const country = text(value.country, 2);
  const admin = text(value.admin, 20);
  return name && country && /^[A-Z]{2}$/.test(country) && admin && /^[A-Za-z0-9]+$/.test(admin)
    ? { country, admin, name }
    : null;
}

export function parseFilterMemory(raw: unknown): FilterMemory {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return NO_MEMORY;
  const value = raw as Record<string, unknown>;
  const resumeId = value.resumeId;
  const nearCity = cityOf(value.nearCity);
  return {
    q: typeof value.q === "string" ? value.q.trim().slice(0, QUERY_CHARS) : "",
    postedWithin: value.postedWithin === 7 || value.postedWithin === 30 ? value.postedWithin : null,
    eligibleOnly: value.eligibleOnly === true,
    resumeId:
      typeof resumeId === "string" && resumeId.length > 0 && resumeId.length <= ID_CHARS
        ? resumeId
        : null,
    workMode: (WORK_MODES as readonly unknown[]).includes(value.workMode)
      ? (value.workMode as WorkMode)
      : null,
    hiring: value.hiring === true,
    nearCity,
    area: nearCity ? null : areaOf(value.area),
    nearKm: (NEAR_KM as readonly unknown[]).includes(value.nearKm)
      ? (value.nearKm as NearKm)
      : null,
  };
}

export type Point = { lat: number; lng: number };

// About 1 km: all a nearby search needs, and all that leaves the browser.
export const roundPoint = (point: Point): Point => ({
  lat: Math.round(point.lat * 100) / 100,
  lng: Math.round(point.lng * 100) / 100,
});

// Role, level and country come from the Looking for line, so the request never narrows by them.
export function memoryFilters(
  memory: FilterMemory,
  {
    remote,
    profileReady,
    point = null,
  }: { remote: boolean; profileReady: boolean; point?: Point | null },
): JobFilters {
  const near = point
    ? { city: null, ...roundPoint(point), km: memory.nearKm ?? POINT_KM }
    : memory.nearCity
      ? { city: memory.nearCity.id, lat: null, lng: null, km: memory.nearKm }
      : null;
  const area =
    !near && memory.area ? { country: memory.area.country, admin: memory.area.admin } : null;
  return {
    ...DEFAULT_FILTERS,
    q: memory.q,
    postedWithin: memory.postedWithin,
    eligibleOnly: profileReady && memory.eligibleOnly,
    remote,
    workMode: remote ? null : memory.workMode,
    hiring: memory.hiring,
    near,
    area,
  };
}

export function searchedOrNarrowed(filters: JobFilters): boolean {
  return (
    filters.q !== "" ||
    filters.postedWithin !== null ||
    filters.eligibleOnly ||
    filters.workMode !== null ||
    filters.hiring ||
    filters.near !== null ||
    filters.area !== null
  );
}

// One removable chip per filter that narrows the list; remote-only shows in the Looking for line instead.
export type FilterChipId =
  "place" | "distance" | "nearMe" | "mode" | "posted" | "hiring" | "eligible";
export type FilterChip = { id: FilterChipId; clear: Partial<FilterMemory>; dropPoint?: true };

export function filterChips(filters: JobFilters): FilterChip[] {
  const chips: FilterChip[] = [];
  const near = filters.near;
  if (near && near.city === null) chips.push({ id: "nearMe", clear: {}, dropPoint: true });
  else if (near) {
    chips.push({ id: "place", clear: { nearCity: null, nearKm: null } });
    if (near.km !== null) chips.push({ id: "distance", clear: { nearKm: null } });
  } else if (filters.area) chips.push({ id: "place", clear: { area: null } });
  if (filters.workMode) chips.push({ id: "mode", clear: { workMode: null } });
  if (filters.postedWithin !== null) chips.push({ id: "posted", clear: { postedWithin: null } });
  if (filters.hiring) chips.push({ id: "hiring", clear: { hiring: false } });
  if (filters.eligibleOnly) chips.push({ id: "eligible", clear: { eligibleOnly: false } });
  return chips;
}

export const CLEARED: Omit<FilterMemory, "resumeId"> = {
  q: "",
  postedWithin: null,
  eligibleOnly: false,
  workMode: null,
  hiring: false,
  nearCity: null,
  area: null,
  nearKm: null,
};
