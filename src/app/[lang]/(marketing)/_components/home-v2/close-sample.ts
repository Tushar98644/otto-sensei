// The sample day's names and times: proper nouns stay as they are; times are written in the page's language.
export const SAMPLE_DAY = {
  // Tuesday 1 December 2026, in UTC so every server writes the same day.
  date: Date.UTC(2026, 11, 1),
  steps: [
    { key: "checked", hour: 8, minute: 0, company: null },
    { key: "jobs", hour: 9, minute: 0, company: null },
    { key: "filled", hour: 11, minute: 0, company: "Northwind" },
    { key: "interview", hour: 14, minute: 30, company: "Woodgrove" },
  ],
  // Steps before this one are done; this one is next.
  next: 3,
} as const;

export type SampleDayStep = (typeof SAMPLE_DAY.steps)[number];
