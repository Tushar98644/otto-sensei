import type { CheckStatus } from "@/lib/checks/types";
import type { HomeMessages } from "./home-copy";

export type DemoResumeMessages = HomeMessages["resume"];

export type DemoJob = { title: string; company: string; dates: string; bullet: string };

export type DemoPerson = {
  name: string;
  role: string;
  email: string;
  phone: string;
  skills: readonly string[];
  languages: readonly string[];
  jobs: readonly DemoJob[];
};

export function demoPerson(t: DemoResumeMessages): DemoPerson {
  return {
    name: "Maya Chen",
    role: t.role,
    email: "maya@example.com",
    // 555-01xx numbers are reserved for fiction.
    phone: "+1 415 555 0134",
    skills: ["Figma", t.skills.research, t.skills.prototyping],
    languages: [t.languages.english, t.languages.spanish],
    jobs: [
      { ...t.jobs.senior, company: "Pinewood Apps" },
      { ...t.jobs.designer, company: "Tidewater Studio" },
    ],
  };
}

export const DEMO_FILE_NAME = "maya-chen.pdf";

export type DemoCheck = { status: CheckStatus; title: string; detail: string };

type CheckKey = keyof HomeMessages["how"]["checks"]["items"];

const CHECK_STATUS: readonly [CheckKey, CheckStatus][] = [
  ["columns", "fail"],
  ["icons", "warn"],
  ["contact", "pass"],
];

export function demoChecks(t: HomeMessages["how"]["checks"]["items"]): DemoCheck[] {
  return CHECK_STATUS.map(([key, status]) => ({ status, ...t[key] }));
}
