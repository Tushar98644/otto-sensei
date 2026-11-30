import { BRAND } from "@/config/brand";

// Names, files and addresses in the hero's sample screens: they read the same in every language.
export const SAMPLE = {
  brand: BRAND.name,
  otto: BRAND.shortName,
  person: "Maya Chen",
  initial: "M",
  email: "maya.chen@example.com",
  file: "maya-chen.pdf",
  site: "careers.northwind.example",
  companies: {
    northwind: "Northwind",
    fabrikam: "Fabrikam",
    tailspin: "Tailspin",
    woodgrove: "Woodgrove",
  },
  resumes: 3,
  // The url bar per tab: Home, Resume check, Jobs, Otto for Chrome (the app's real paths).
  urls: [
    "ottosensei.com/dashboard",
    "ottosensei.com/studio",
    "ottosensei.com/dashboard/jobs",
    "careers.northwind.example/apply",
  ],
  fillStep: "7 / 12",
} as const;

// The hero's four tabs, in order: their words live under tabs.long and tabs.short.
export const TAB_KEYS = ["home", "check", "jobs", "chrome"] as const;

export type TabKey = (typeof TAB_KEYS)[number];

export const OTTO_MARK = "/brand/otto-sensei-mark.svg";

export type BrandKind = "fills" | "inside" | "matches" | "source";

// Real integrations only (checked against the product): never customers, never "trusted by".
export const WORKS_WITH = {
  fillsForms: ["Greenhouse", "Lever", "Ashby", "Workday"],
  findJobsFrom: ["Claude", "ChatGPT"],
} as const;
