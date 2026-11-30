import "server-only";
import { cityKey } from "./cities";
import data from "./areas.json";

// GeoNames' first-level regions (states, provinces, nations) that a listed city is in (CC BY 4.0), the most people first (scripts/geo-areas.ts).
export type Area = { country: string; admin: string; name: string };

type Table = { list: Area[]; keys: string[]; byKey: Map<string, Area> };

let table: Table | null = null;

function load(): Table {
  if (table) return table;
  const list: Area[] = [];
  const keys: string[] = [];
  const byKey = new Map<string, Area>();
  for (const row of data.rows.split("\n")) {
    const [country = "", admin = "", name = "", ascii = ""] = row.split("|");
    const area = { country, admin, name: name || ascii };
    const nameKey = cityKey(area.name);
    const asciiKey = cityKey(ascii);
    list.push(area);
    keys.push(nameKey === asciiKey ? nameKey : `${nameKey}|${asciiKey}`);
    byKey.set(`${country}.${admin}`, area);
  }
  table = { list, keys, byKey };
  return table;
}

export const areaOf = (country: string, admin: string): Area | null =>
  load().byKey.get(`${country}.${admin}`) ?? null;

// Regions whose name starts with the words typed ("cal" finds California), the most people first.
export function searchAreas(query: string, limit: number): Area[] {
  const key = cityKey(query);
  if (key.length < 2) return [];
  const { list, keys } = load();
  const found: Area[] = [];
  for (let i = 0; i < list.length && found.length < limit; i++) {
    const names = keys[i] ?? "";
    if (names.startsWith(key) || names.includes(`|${key}`)) found.push(list[i]!);
  }
  return found;
}
