import type { RoleExample } from "../types";

export const cashier = {
  slug: "cashier",
  role: "Cashier",
  occupation: "41-2011.00",
  titles: ["Cashier", "Retail Cashier", "Grocery Cashier"],
  updated: "2026-12-10",
  card: "Scan speed, balanced drawers and short lines, from register to lead cashier.",
  description:
    "A cashier resume example with lines that show scan speed, balanced drawers and customer counts, plus the POS and cash handling skills posts ask for.",
  intro:
    "A cashier resume is short on titles and long on trust. Managers want to know you are quick at the register, careful with cash and calm with a long line. This example shows each of those with a number, from a variety store to a lead role at a grocery store.",
  person:
    "Kiara is made up: a lead cashier with 5 years on registers, first at a variety store and then at a grocery store in Wichita. Names, companies and numbers are invented.",
  resume: {
    title: "Cashier resume",
    template: "classic",
    basics: {
      name: "Kiara Holt",
      headline: "Lead Cashier",
      email: "kiara.holt@example.com",
      phone: "+1 316 555 0117",
      location: "Wichita, KS",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/kiara-holt" }],
    },
    summary:
      "Grocery cashier with 5 years on busy registers, now leading the evening front end at a 40,000-square-foot store. Fast and accurate at the till, calm with long lines, and trusted with cash, coupons and returns.",
    experience: [
      {
        company: "Quillby's Market",
        title: "Lead Cashier",
        location: "Wichita, KS",
        startDate: "Mar 2025",
        endDate: "Present",
        bullets: [
          "Run the evening front end with 6 cashiers, keeping the average wait under 4 minutes through the 5 to 7 p.m. rush.",
          "Balance 2 to 3 cash drawers a shift, with an average variance under $1 across 20 months and no write-ups.",
          "Trained 9 new cashiers on the POS, produce codes and coupon rules, so each ran a register alone by their third shift.",
          "Signed up 1,100 shoppers for the loyalty card in 2025 by offering it on every first visit, the most of any cashier at the store.",
        ],
      },
      {
        company: "Quillby's Market",
        title: "Grocery Cashier",
        location: "Wichita, KS",
        startDate: "Sep 2023",
        endDate: "Feb 2025",
        bullets: [
          "Scanned an average of 28 items a minute while keeping voids under 0.5% of transactions.",
          "Flagged 35 counterfeit bills with a pen and UV check, stopping about $1,900 in losses over 18 months.",
        ],
      },
      {
        company: "Fennwick Variety",
        title: "Cashier",
        location: "Wichita, KS",
        startDate: "Jun 2021",
        endDate: "Aug 2023",
        bullets: [
          "Served 150 to 200 customers a shift at a 2-register store, often working the front alone on weekend mornings.",
          "Restocked and faced 6 aisles between rushes, which cut about an hour from the closing shift's restock list.",
        ],
      },
    ],
    education: [
      {
        school: "Larchmont Plains Community College",
        degree: "A.A.",
        field: "Business",
        startDate: "2024",
        endDate: "2027",
      },
    ],
    skills: [
      {
        label: "Register",
        items: ["Cash handling", "Point of sale", "Returns and exchanges", "Coupons and loyalty"],
      },
      { label: "Store", items: ["Customer service", "Loss prevention", "Stock control"] },
      { label: "Tools", items: ["NCR POS", "Self-checkout", "Excel"] },
    ],
  },
  lines: [
    {
      weak: "Responsible for handling cash and running the register.",
      strong:
        "Balance 2 to 3 cash drawers a shift, with an average variance under $1 across 20 months and no write-ups.",
    },
    {
      weak: "Helped train new cashiers.",
      strong:
        "Trained 9 new cashiers on the POS, produce codes and coupon rules, so each ran a register alone by their third shift.",
    },
    {
      weak: "Handled a high volume of customers.",
      strong:
        "Scanned an average of 28 items a minute while keeping voids under 0.5% of transactions.",
    },
  ],
  skills: [
    { label: "Register", items: ["Cash handling", "Point of sale", "Customer service"] },
    { label: "Store", items: ["Loss prevention", "Stock control", "Upselling"] },
    { label: "Office tools", items: ["Excel", "Google Sheets"] },
  ],
  tips: [
    {
      title: "Put numbers on speed and accuracy",
      text: "Items a minute, drawer variance, voids, customers a shift. Managers hiring cashiers want someone fast and right at the same time, so show both.",
    },
    {
      title: "Show you are trusted with money",
      text: "Balanced drawers, safe counts, deposits, counterfeit checks. If you opened or closed the store or did the bank run, say so.",
    },
    {
      title: "Name the systems and the shifts",
      text: "The POS you used, the self-checkouts you watched, and the hours you can work. Nights, weekends and holidays are often the first thing a store manager checks.",
    },
  ],
  mistakes: [
    {
      title: "“Friendly and hard-working”",
      text: "Otto's line check reads these as stock phrases. A loyalty sign-up count or a wait time you kept short says the same thing and proves it.",
    },
    {
      title: "Leaving out short jobs",
      text: "Seasonal and part-time register work counts. List it with the dates, especially if it covered the holiday rush.",
    },
    {
      title: "One line for each task",
      text: "“Scanned items. Bagged groceries. Counted the drawer.” reads like the job post. Fold the routine into one line and spend the rest on results.",
    },
  ],
  faq: [
    {
      question: "What should a cashier resume include?",
      answer:
        "Where and how long you worked a register, how many customers you served, your cash accuracy, the POS systems you know, and when you can work.",
    },
    {
      question: "Can I write a cashier resume with no experience?",
      answer:
        "Yes. Use school, volunteer or family business work that involved money, customers or counting stock, and give numbers where you can. A short summary that says which shifts you can work helps too.",
    },
    {
      question: "How do I move from cashier to a lead or front-end supervisor role?",
      answer:
        "Show the lead work you already do: training, opening or closing, the cash office, covering breaks. Give each a number, and say in your summary the role you want next.",
    },
  ],
  related: ["retail-sales-associate", "barista", "store-manager"],
} as const satisfies RoleExample;
