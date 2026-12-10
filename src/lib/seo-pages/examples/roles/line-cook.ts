import type { RoleExample } from "../types";

export const lineCook = {
  slug: "line-cook",
  role: "Line cook",
  occupation: "35-2014.00",
  titles: ["Line Cook", "Cook", "Restaurant Cook"],
  updated: "2026-12-10",
  card: "Covers, ticket times and food cost, from prep cook to running the grill.",
  description:
    "A line cook resume example with lines on covers, ticket times and food waste, plus the station, knife and food safety skills kitchen posts ask for.",
  intro:
    "A chef reading a line cook resume wants to know three things: which stations you can run, how much volume you can take, and whether you respect food cost and safety. This example answers each with a number, from prep and fry to running the grill on a 180-cover night.",
  person:
    "Victor is made up: a line cook with 6 years in two restaurants in Tulsa, now on grill and sauté. Names, companies and numbers are invented.",
  resume: {
    title: "Line cook resume",
    template: "compact",
    basics: {
      name: "Victor Salcedo",
      headline: "Line Cook, Grill and Sauté",
      email: "victor.salcedo@example.com",
      phone: "+1 918 555 0172",
      location: "Tulsa, OK",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/victor-salcedo" }],
    },
    summary:
      "Line cook with 6 years in high-volume kitchens, now running grill and sauté on a 180-cover dinner service. Keeps tickets moving on busy nights, plates to spec, and watches waste and temperatures closely.",
    experience: [
      {
        company: "Turquoise Ladle Kitchen",
        title: "Line Cook, Grill and Sauté",
        location: "Tulsa, OK",
        startDate: "May 2023",
        endDate: "Present",
        bullets: [
          "Run the grill station on a 180-cover dinner service, keeping ticket times under 14 minutes on Friday and Saturday nights.",
          "Cut protein waste by 18% by building a par sheet from 6 weeks of sales for each day of the week.",
          "Trained 5 new cooks on grill temperatures, plating specs and allergy tickets, and all ran the station alone within 4 weeks.",
          "Logged cooler and hot-holding temperatures every 2 hours, with no violations in 3 county health inspections.",
        ],
      },
      {
        company: "Sandpiper Grill & Taproom",
        title: "Prep and Fry Cook",
        location: "Tulsa, OK",
        startDate: "Feb 2020",
        endDate: "Apr 2023",
        bullets: [
          "Prepped 40 to 60 items each morning from the daily list, from sauces to 30 pounds of hand-cut fries.",
          "Covered fry, salad and expo on short-staffed nights, working 3 stations in a single shift when needed.",
        ],
      },
    ],
    education: [
      {
        school: "Cimarron Bend Community College",
        degree: "Certificate",
        field: "Culinary Arts",
        startDate: "2018",
        endDate: "2019",
      },
    ],
    skills: [
      {
        label: "Kitchen",
        items: ["Grill", "Sauté", "Food preparation", "Knife skills", "Plating"],
      },
      { label: "Safety", items: ["Food safety", "HACCP", "Allergen handling"] },
      { label: "Kitchen management", items: ["Par sheets", "Inventory management"] },
      { label: "Languages", items: ["Spanish", "English"] },
    ],
    certifications: [
      {
        name: "ServSafe Food Protection Manager",
        issuer: "National Restaurant Association",
        date: "2025",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for the grill station.",
      strong:
        "Run the grill station on a 180-cover dinner service, keeping ticket times under 14 minutes on Friday and Saturday nights.",
    },
    {
      weak: "Helped with prep in the mornings.",
      strong:
        "Prepped 40 to 60 items each morning from the daily list, from sauces to 30 pounds of hand-cut fries.",
    },
    {
      weak: "Worked on cutting food waste.",
      strong:
        "Cut protein waste by 18% by building a par sheet from 6 weeks of sales for each day of the week.",
    },
  ],
  skills: [
    { label: "Kitchen", items: ["Food preparation", "Knife skills"] },
    { label: "Safety", items: ["Food safety", "ServSafe", "HACCP"] },
    { label: "Kitchen management", items: ["Inventory management"] },
  ],
  tips: [
    {
      title: "Name your stations",
      text: "Grill, sauté, fry, garde manger, prep. A chef hiring for one station wants to see it near the top of your resume.",
    },
    {
      title: "Give the volume and the ticket times",
      text: "Covers a night and how fast your station kept up tell a chef more than a description of the menu.",
    },
    {
      title: "Show you care about food cost and safety",
      text: "Waste you cut, par sheets, temperature logs, clean inspections. This is the work that moves a cook toward sous chef.",
    },
  ],
  mistakes: [
    {
      title: "“Hard worker in a fast-paced kitchen”",
      text: "Every kitchen is fast-paced, and every cook says it. Your covers per night and ticket times show it.",
    },
    {
      title: "Copying the menu",
      text: "A list of dishes does not show your part. Say which station you ran and how many plates went out.",
    },
    {
      title: "Leaving off food safety training",
      text: "Many states and counties require food handler training, and many kitchens want a manager certificate for leads. List the card or certificate you hold, with its year.",
    },
  ],
  faq: [
    {
      question: "What should a line cook resume include?",
      answer:
        "The kitchens and their style, the stations you worked, covers per service, ticket times, prep work, and your food safety training.",
    },
    {
      question: "Do line cooks need a food handler card?",
      answer:
        "In many states and counties, yes, usually within a set time after you are hired. Rules differ, so check your local health department. ServSafe certificates are widely recognized.",
    },
    {
      question: "How do I go from line cook to sous chef?",
      answer:
        "Show the lead work you already do: training cooks, ordering, prep lists, waste and cost results, running the line when the chef is out. Give each a number.",
    },
  ],
  related: ["server", "bartender", "barista"],
} as const satisfies RoleExample;
