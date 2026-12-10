import type { RoleExample } from "../types";

export const storeManager = {
  slug: "store-manager",
  role: "Store manager",
  occupation: "41-1011.00",
  titles: ["Store Manager", "Assistant Store Manager", "Retail Manager"],
  updated: "2026-12-10",
  card: "Sales against plan, payroll, shrink and turnover, from supervisor to store manager.",
  description:
    "A store manager resume example with lines on sales against plan, payroll, shrink and turnover, plus the P&L, inventory and team skills posts ask for.",
  intro:
    "District managers judge a store by a handful of numbers: sales against plan, payroll, shrink and turnover. A store manager resume built around them reads like a store review that went well. This example climbs from department supervisor to running a $14M hardware store.",
  person:
    "Gregory is made up: a store manager with 11 years in retail, first in apparel in Lexington and then at a hardware store in Louisville. Names, companies and numbers are invented.",
  resume: {
    title: "Store manager resume",
    template: "executive",
    basics: {
      name: "Gregory Lindgren",
      headline: "Store Manager",
      email: "gregory.lindgren@example.com",
      phone: "+1 502 555 0134",
      location: "Louisville, KY",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/gregory-lindgren" }],
    },
    summary:
      "Store manager with 11 years in retail, now running a $14M hardware store with 48 employees. Grows sales while holding payroll and shrink down, and builds the key holders and assistant managers who run the next stores.",
    experience: [
      {
        company: "Tallowmere Hardware",
        title: "Store Manager",
        location: "Louisville, KY",
        startDate: "Mar 2022",
        endDate: "Present",
        bullets: [
          "Run a $14M store with 48 employees, growing sales 9% in 2025 while holding payroll to 11% of sales.",
          "Cut shrink from 2.4% to 1.3% of sales in 18 months by moving high-theft items behind the counter and adding weekly cycle counts.",
          "Lowered hourly turnover from 72% to 45% by building a 2-week onboarding plan and promoting 6 associates to key holder.",
          "Raised the store's customer survey score from 71 to 84 by staffing the paint and contractor desks at peak hours.",
        ],
      },
      {
        company: "Brindle & Finch Apparel",
        title: "Assistant Store Manager",
        location: "Lexington, KY",
        startDate: "May 2018",
        endDate: "Feb 2022",
        bullets: [
          "Built weekly schedules for 30 associates, keeping labor within 0.5% of budget for 3 years.",
          "Led the store's move to a new POS system in 2020, training 30 staff in 2 weeks with no registers down on launch day.",
        ],
      },
      {
        company: "Brindle & Finch Apparel",
        title: "Department Supervisor",
        location: "Lexington, KY",
        startDate: "Jun 2015",
        endDate: "Apr 2018",
        bullets: [
          "Grew women's department sales 12% in 2017 by resetting the floor around the top 40 styles.",
          "Trained 15 new associates on selling and fitting room service, 4 of whom later became supervisors.",
        ],
      },
    ],
    education: [
      {
        school: "Ashgrove State University",
        degree: "B.S.",
        field: "Business Administration",
        startDate: "2011",
        endDate: "2015",
      },
    ],
    skills: [
      {
        label: "Operations",
        items: ["P&L", "Budgeting", "Payroll", "Inventory management", "Loss prevention"],
      },
      { label: "People", items: ["Team leadership", "Hiring", "Scheduling", "Mentoring"] },
      { label: "Tools", items: ["Excel", "Workday", "Google Sheets"] },
    ],
  },
  lines: [
    {
      weak: "Responsible for store operations and staff.",
      strong:
        "Run a $14M store with 48 employees, growing sales 9% in 2025 while holding payroll to 11% of sales.",
    },
    {
      weak: "Worked on reducing shrink.",
      strong:
        "Cut shrink from 2.4% to 1.3% of sales in 18 months by moving high-theft items behind the counter and adding weekly cycle counts.",
    },
    {
      weak: "Helped improve employee retention.",
      strong:
        "Lowered hourly turnover from 72% to 45% by building a 2-week onboarding plan and promoting 6 associates to key holder.",
    },
  ],
  skills: [
    { label: "Operations", items: ["P&L", "Budgeting", "Payroll", "Forecasting"] },
    {
      label: "Store",
      items: [
        "Inventory management",
        "Loss prevention",
        "Visual merchandising",
        "Customer service",
      ],
    },
    { label: "People and tools", items: ["Team leadership", "Mentoring", "Recruiting", "Excel"] },
  ],
  tips: [
    {
      title: "Lead with the size of the store",
      text: "Annual sales, staff count and square footage tell a district manager what you can run before they read a bullet. Put them in your summary or the first line of each job.",
    },
    {
      title: "Show the four numbers districts watch",
      text: "Sales against plan, payroll as a share of sales, shrink and turnover. One clear number for each covers most of what a hiring manager will ask.",
    },
    {
      title: "Count the people you grew",
      text: "Associates you promoted to key holder, supervisor or assistant manager show you build a bench, and that is often what moves a store manager up to a district role.",
    },
  ],
  mistakes: [
    {
      title: "“Oversaw all store operations”",
      text: "It is true of every store manager and says nothing about how the store did. Replace it with the store's results while you ran it.",
    },
    {
      title: "Only the good quarters",
      text: "Hiring managers know stores have hard years. If sales fell across the market, say what you held steady: margin, payroll, shrink or service scores.",
    },
    {
      title: "Dropping the assistant manager years",
      text: "Assistant and department roles show how you learned the job. Keep them, with one or two numbers each.",
    },
  ],
  faq: [
    {
      question: "What should a store manager resume include?",
      answer:
        "The size of each store (sales, staff, square feet), results against plan, payroll and shrink numbers, turnover, and how many people you hired, trained and promoted.",
    },
    {
      question: "How do I move from assistant store manager to store manager?",
      answer:
        "Show the parts of the job you already run: schedules, payroll, hiring, a department's sales or a reset. Give each a number, and say in your summary that you are ready for your own store.",
    },
    {
      question: "Should I put P&L on my resume if I didn't set the budget?",
      answer:
        "Yes, if you were measured on it. Say which lines you controlled, such as payroll or supplies, and how they ended against budget.",
    },
  ],
  related: ["retail-sales-associate", "operations-manager", "cashier"],
} as const satisfies RoleExample;
