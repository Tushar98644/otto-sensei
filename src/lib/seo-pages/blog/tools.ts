import { PLANS, planIncludes, type Feature } from "@/config/plans";
import { SEO_PATHS } from "../paths";

type BlogTool = {
  href: string;
  title: string;
  text: string;
  // The plan feature a Pro tool spends; free tools have none.
  feature?: Feature;
};

// Otto's tools an article can point to, each described only by what its own page says it does.
export const BLOG_TOOLS = {
  resumeChecker: {
    href: SEO_PATHS.resumeChecker,
    title: "Resume checker",
    text: "Upload a PDF or Word resume to see the text hiring software pulls from it and which file checks pass. No account needed.",
  },
  jobMatch: {
    href: SEO_PATHS.jobMatch,
    title: "Job match check",
    text: "Paste your resume and a job post to see which skills the post names and which ones your resume shows.",
  },
  bulletChecker: {
    href: SEO_PATHS.bulletChecker,
    title: "Resume bullet checker",
    text: "Paste your resume lines to see which start weak, miss a result or lean on stock phrases.",
  },
  aiResumeCheck: {
    href: SEO_PATHS.aiResumeCheck,
    title: "AI resume check",
    text: "Paste your resume to see which lines read like stock AI writing and how to make them sound like you.",
  },
  scamCheck: {
    href: SEO_PATHS.scamCheck,
    title: "Job scam checker",
    text: "Paste a job post or message to see the warning signs of a fake job before you reply.",
  },
} as const satisfies Record<string, BlogTool>;

export type BlogToolId = keyof typeof BLOG_TOOLS;

export function blogTool(id: BlogToolId): BlogTool {
  return BLOG_TOOLS[id];
}

// "Free", or the plan a tool comes with, from the plan config.
export function toolPlan(id: BlogToolId): string {
  const { feature } = blogTool(id);
  return feature && !planIncludes("free", feature) ? PLANS.pro.name : PLANS.free.name;
}
