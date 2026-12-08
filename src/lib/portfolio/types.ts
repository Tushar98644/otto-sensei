// Must match the CHECK on portfolios.template; the table stays for users' data.
export const PORTFOLIO_TEMPLATE_IDS = [
  "navy",
  "dock",
  "reel",
  "bento",
  "cv",
  "prose",
  "folio",
  "paper",
  "gazette",
  "terminal",
  "brutal",
  "card",
  "retro",
  "starring",
  "bubble",
] as const;
export type PortfolioTemplateId = (typeof PORTFOLIO_TEMPLATE_IDS)[number];
