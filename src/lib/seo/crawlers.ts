// AI search and answer crawlers, named so a host-level default can't quietly shut them out.
export const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
] as const;

// Link-index crawlers that send no visitors. They read the same pages as everyone, at one page a minute (robots.ts): on 2026-12-12 AhrefsBot alone was 7.2K of 16K requests in 12 hours.
export const SLOWED_CRAWLERS = ["AhrefsBot"] as const;
export const SLOWED_CRAWL_DELAY_S = 60;
