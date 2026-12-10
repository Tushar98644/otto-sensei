import type { RoleExample } from "../types";

export const retailSalesAssociate = {
  slug: "retail-sales-associate",
  role: "Retail sales associate",
  occupation: "41-2031.00",
  titles: ["Sales Associate", "Retail Associate", "Sales Floor Associate"],
  updated: "2026-12-10",
  card: "Sales per shift, units per transaction and floor sets, in shoes and home goods.",
  description:
    "A retail sales associate resume example with lines on sales per shift, units per transaction and floor sets, plus the store skills retail posts ask for.",
  intro:
    "Stores measure their associates every day: sales per hour, units per transaction, card sign-ups, returns. A sales associate resume that quotes those numbers reads like the store's own report. This example moves from a shoe store to a senior role at a home goods store.",
  person:
    "Alyssa is made up: a senior sales associate with 5 years in shoe and home goods stores in El Paso. Names, companies and numbers are invented.",
  resume: {
    title: "Retail sales associate resume",
    template: "modern",
    basics: {
      name: "Alyssa Navarro",
      headline: "Senior Sales Associate",
      email: "alyssa.navarro@example.com",
      phone: "+1 915 555 0128",
      location: "El Paso, TX",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/alyssa-navarro" }],
    },
    summary:
      "Retail sales associate with 5 years on the floor in shoes and home goods. Sells by listening first, keeps the floor ready for the next rush, and knows the stockroom as well as the register.",
    experience: [
      {
        company: "Wrenfield Home Goods",
        title: "Senior Sales Associate",
        location: "El Paso, TX",
        startDate: "Feb 2024",
        endDate: "Present",
        bullets: [
          "Sell an average of $1,900 a shift, 18% above the store average, by walking customers through room sets instead of single items.",
          "Raised units per transaction from 2.1 to 2.8 over 6 months by pairing bedding and lighting add-ons at the register.",
          "Opened 140 store credit card accounts in 2025 by explaining the first-purchase discount at checkout, the most among 22 associates.",
          "Set 4 seasonal floor resets from corporate planograms, finishing each a day before the launch date.",
        ],
      },
      {
        company: "Copperline Shoes",
        title: "Sales Associate",
        location: "El Paso, TX",
        startDate: "Jun 2021",
        endDate: "Jan 2024",
        bullets: [
          "Fitted 25 to 40 customers a shift by measuring both feet and checking gait, keeping returns at 6% of sales against a 10% district average.",
          "Cut the backroom count gap from 3% to under 1% by setting up a size-run check after each delivery.",
        ],
      },
    ],
    education: [
      {
        school: "Mesquite Flats Community College",
        degree: "A.A.",
        field: "Business Administration",
        startDate: "2019",
        endDate: "2021",
      },
    ],
    skills: [
      {
        label: "Selling",
        items: ["Customer service", "Upselling", "Store credit card sales", "Visual merchandising"],
      },
      {
        label: "Store",
        items: ["Point of sale", "Cash handling", "Stock control", "Loss prevention"],
      },
      { label: "Languages", items: ["Spanish", "English"] },
    ],
  },
  lines: [
    {
      weak: "Assisted customers on the sales floor.",
      strong:
        "Sell an average of $1,900 a shift, 18% above the store average, by walking customers through room sets instead of single items.",
    },
    {
      weak: "Responsible for merchandising and floor sets.",
      strong:
        "Set 4 seasonal floor resets from corporate planograms, finishing each a day before the launch date.",
    },
    {
      weak: "Helped with inventory in the stockroom.",
      strong:
        "Cut the backroom count gap from 3% to under 1% by setting up a size-run check after each delivery.",
    },
  ],
  skills: [
    { label: "Selling", items: ["Customer service", "Upselling", "Visual merchandising"] },
    {
      label: "Store",
      items: ["Point of sale", "Cash handling", "Stock control", "Loss prevention"],
    },
    { label: "Tools", items: ["Shopify", "Excel"] },
  ],
  tips: [
    {
      title: "Use the numbers on your sales report",
      text: "Sales per hour or per shift, units per transaction, conversion, card or loyalty sign-ups. Store managers check them every day, so they know what good looks like.",
    },
    {
      title: "Show the floor work too",
      text: "Floor sets, planograms, stock counts, shipments. An associate who can run a reset or a delivery is one a manager can leave in charge of a section.",
    },
    {
      title: "Match the store you are applying to",
      text: "Luxury, big box and specialty stores sell in different ways. Lead with the experience closest to theirs, and use their words, such as “client” or “guest”, where the post does.",
    },
  ],
  mistakes: [
    {
      title: "“Excellent people skills”",
      text: "Every sales associate resume says it. Units per transaction or your sales rank on the team says it with proof.",
    },
    {
      title: "Listing only register work",
      text: "Most associates run the register; fewer sell. If your sales numbers are good, put them first and keep the register to one line.",
    },
    {
      title: "Leaving out the holiday season",
      text: "Peak season shows you can handle the busiest weeks of the year. Mention the volume or the extra shifts if they stand out.",
    },
  ],
  faq: [
    {
      question: "What skills should a retail sales associate resume show?",
      answer:
        "Selling and customer service, the POS and stock systems you used, visual merchandising and cash handling. Back each one with a number from your store's reports.",
    },
    {
      question: "How do I describe retail work if I didn't have sales targets?",
      answer:
        "Use what was counted: customers helped a shift, returns handled, sign-ups, shipments processed or floor sets finished. Any honest count beats a list of duties.",
    },
    {
      question: "Should I list part-time and seasonal retail jobs?",
      answer:
        "Yes, with dates. Several short retail jobs show steady work in the same field. If the list gets long, group the oldest ones under a single line.",
    },
  ],
  related: ["cashier", "store-manager", "sales-representative"],
} as const satisfies RoleExample;
