import type { RoleExample } from "../types";

export const salesRepresentative = {
  slug: "sales-representative",
  role: "Sales representative",
  occupation: "41-4012.00",
  titles: ["Sales Representative", "Outside Sales Representative", "Sales Rep"],
  updated: "2026-12-10",
  card: "Territory growth, quota and new accounts for a field rep selling supplies.",
  description:
    "A sales representative resume example with lines on territory growth, quota and new accounts in numbers, plus the CRM and selling skills field posts want.",
  intro:
    "A field sales resume lives or dies on its numbers: territory size, sales growth, quota, new accounts. Sales managers read those first and the rest only if the numbers hold up. This example follows a rep from inside sales to an outside territory selling medical supplies.",
  person:
    "Monique is made up: an outside sales representative with 8 years, first in inside sales for an industrial distributor and then selling medical supplies to clinics around Cincinnati. Names, companies and numbers are invented.",
  resume: {
    title: "Sales representative resume",
    template: "classic",
    basics: {
      name: "Monique Sanders",
      headline: "Outside Sales Representative, Medical Supplies",
      email: "monique.sanders@example.com",
      phone: "+1 513 555 0158",
      location: "Cincinnati, OH",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/monique-sanders" }],
    },
    summary:
      "Outside sales representative with 8 years in B2B distribution, now running a 9-county territory for a medical supply wholesaler. Opens new accounts in person, keeps existing ones stocked and loyal, and hits quota year after year.",
    experience: [
      {
        company: "Tessmore Medical Supply",
        title: "Outside Sales Representative",
        location: "Cincinnati, OH",
        startDate: "Apr 2022",
        endDate: "Present",
        bullets: [
          "Grew a 9-county territory from $2.1M to $3.4M in yearly sales over 3 years by opening 38 new clinics and surgery centers.",
          "Reached 118% of quota in 2025 through quarterly business reviews with the top 20 accounts, ranking 2nd of 14 reps in the region.",
          "Won a 3-year supply contract worth $780,000 a year from a 6-site orthopedic group by setting up monthly stock reviews that ended their stockouts.",
          "Visited about 25 accounts a week and logged every call in Salesforce, keeping a pipeline of 3 times quota.",
        ],
      },
      {
        company: "Ollander Industrial Distributors",
        title: "Inside Sales Representative",
        location: "Cincinnati, OH",
        startDate: "Jun 2018",
        endDate: "Mar 2022",
        bullets: [
          "Made 60 cold calls a day to plant buyers, booking 15 meetings a month for the outside sales team.",
          "Upsold safety and maintenance supplies to 120 existing accounts, raising the average order from $640 to $910.",
        ],
      },
    ],
    education: [
      {
        school: "Kinross Valley University",
        degree: "B.S.",
        field: "Business Administration",
        startDate: "2014",
        endDate: "2018",
      },
    ],
    skills: [
      {
        label: "Sales",
        items: [
          "Territory management",
          "Prospecting",
          "Cold calling",
          "Negotiation",
          "Account management",
          "Upselling",
        ],
      },
      { label: "Tools", items: ["Salesforce", "HubSpot", "Excel"] },
    ],
  },
  lines: [
    {
      weak: "Helped grow sales in my territory.",
      strong:
        "Grew a 9-county territory from $2.1M to $3.4M in yearly sales over 3 years by opening 38 new clinics and surgery centers.",
    },
    {
      weak: "Consistently met or exceeded sales targets.",
      strong:
        "Reached 118% of quota in 2025 through quarterly business reviews with the top 20 accounts, ranking 2nd of 14 reps in the region.",
    },
    {
      weak: "Made cold calls to new prospects.",
      strong:
        "Made 60 cold calls a day to plant buyers, booking 15 meetings a month for the outside sales team.",
    },
  ],
  skills: [
    {
      label: "Selling",
      items: ["Cold calling", "Lead generation", "Negotiation", "Account management", "Upselling"],
    },
    { label: "CRM", items: ["Salesforce", "HubSpot", "CRM", "Pipeline management"] },
    { label: "Planning", items: ["Forecasting", "Inventory management", "Excel"] },
  ],
  tips: [
    {
      title: "Describe the territory",
      text: "Say what you sold, to whom, and where: the product line, the type of buyer, the counties or states. A manager can then compare your territory with theirs.",
    },
    {
      title: "Lead with quota and growth",
      text: "Percent of quota by year, sales growth in dollars, rank on the team. Put the strongest figure in your summary so it is read first.",
    },
    {
      title: "Count new accounts and big wins",
      text: "How many new accounts you opened, and one or two contracts that mattered, with their size and how you won them. That shows how you sell, not only how much.",
    },
  ],
  mistakes: [
    {
      title: "“Consistently met or exceeded targets”",
      text: "Without the numbers, it reads like every sales resume. Give the percent of quota for each year you can, even the years that were only close.",
    },
    {
      title: "Hiding the product",
      text: "Buyers and managers care what you sold. Medical supplies, industrial parts and food service products are different sales, so name the product line.",
    },
    {
      title: "Leaving out account care",
      text: "Field reps keep accounts as much as they win them. Add reorder rates, account reviews or stock programs that kept customers buying.",
    },
  ],
  faq: [
    {
      question: "What should a sales representative resume include?",
      answer:
        "Your territory and product line, quota attainment by year, sales growth, new accounts opened, key contracts, your CRM, and the type of buyers you sell to.",
    },
    {
      question: "How do I show sales results if my company kept numbers private?",
      answer:
        "Use percentages, ranks and ranges instead of exact dollars, such as “118% of quota” or “2nd of 14 reps”. Those show the result without sharing private figures.",
    },
    {
      question: "How do I move from inside sales to outside sales?",
      answer:
        "Show the parts of the job you already do: booking meetings, keeping accounts, upselling, closing small deals by phone. Give numbers for each, and say you want a field territory in your summary.",
    },
  ],
  related: ["account-executive", "business-development", "retail-sales-associate"],
} as const satisfies RoleExample;
