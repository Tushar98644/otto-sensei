import type { RoleExample } from "../types";

export const warehouseWorker = {
  slug: "warehouse-worker",
  role: "Warehouse worker",
  occupation: "53-7062.00",
  titles: ["Warehouse Worker", "Warehouse Associate", "Warehouse Material Handler"],
  updated: "2026-12-10",
  card: "Pick rate, accuracy and a clean safety record, from the dock to the forklift.",
  description:
    "A warehouse worker resume example with lines on pick rate, accuracy and safety, plus the forklift, RF scanner and shipping skills warehouse posts ask for.",
  intro:
    "Warehouses track almost everything a worker does: units an hour, accuracy, trailers unloaded, days without an incident. A warehouse resume that quotes those numbers reads like a good shift report. This example moves from the receiving dock to picking and forklift work at a large fulfillment center.",
  person:
    "Jamal is made up: a warehouse associate with 5 years in distribution and fulfillment centers in Memphis. Names, companies and numbers are invented.",
  resume: {
    title: "Warehouse worker resume",
    template: "classic",
    basics: {
      name: "Jamal Booker",
      headline: "Warehouse Associate, Forklift Trained",
      email: "jamal.booker@example.com",
      phone: "+1 901 555 0185",
      location: "Memphis, TN",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/jamal-booker" }],
    },
    summary:
      "Warehouse associate with 5 years in receiving, picking and forklift work at distribution and fulfillment centers. Keeps a high pick rate without losing accuracy, and has a clean safety record on every piece of equipment.",
    experience: [
      {
        company: "Kestrel Point Fulfillment",
        title: "Warehouse Associate",
        location: "Memphis, TN",
        startDate: "Sep 2023",
        endDate: "Present",
        bullets: [
          "Pick 140 to 160 units an hour with an RF scanner at 99.8% accuracy in a 600,000-square-foot fulfillment center.",
          "Move 60 to 80 pallets a shift on a reach truck and a sit-down forklift, with no safety incidents in 3 years.",
          "Trained 12 new hires on scanner picking and pallet wrapping, raising their first-month rate from 85 to 110 units an hour.",
          "Ran weekly cycle counts in 2 aisles, finding $18,000 of mislocated stock before the year-end inventory.",
        ],
      },
      {
        company: "Quarrystone Distribution",
        title: "Warehouse Worker",
        location: "Memphis, TN",
        startDate: "Jun 2021",
        endDate: "Aug 2023",
        bullets: [
          "Unloaded 8 to 10 trailers a shift on the receiving dock, checking each load against the packing list.",
          "Cut loading errors from 9 a month to 2 by labeling dock doors by route and checking pallets before wrapping.",
        ],
      },
    ],
    education: [
      {
        school: "Delta Cypress Community College",
        degree: "Certificate",
        field: "Supply Chain and Logistics",
        startDate: "2022",
        endDate: "2023",
      },
    ],
    skills: [
      {
        label: "Warehouse",
        items: ["Order picking", "Shipping and receiving", "Cycle counts", "Pallet wrapping"],
      },
      {
        label: "Equipment",
        items: ["Sit-down forklift", "Reach truck", "Pallet jack", "RF scanner"],
      },
      { label: "Systems and safety", items: ["Manhattan WMS", "OSHA safety rules"] },
    ],
    certifications: [
      {
        name: "Forklift operator training (sit-down and reach truck)",
        issuer: "Kestrel Point Fulfillment",
        date: "2023",
      },
      {
        name: "OSHA 10-Hour General Industry",
        issuer: "OSHA Outreach Training Program",
        date: "2024",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for picking and packing orders.",
      strong:
        "Pick 140 to 160 units an hour with an RF scanner at 99.8% accuracy in a 600,000-square-foot fulfillment center.",
    },
    {
      weak: "Helped unload trucks.",
      strong:
        "Unloaded 8 to 10 trailers a shift on the receiving dock, checking each load against the packing list.",
    },
    {
      weak: "Handled forklift duties.",
      strong:
        "Move 60 to 80 pallets a shift on a reach truck and a sit-down forklift, with no safety incidents in 3 years.",
    },
  ],
  skills: [
    {
      label: "Warehouse",
      items: [
        "Order picking",
        "Shipping and receiving",
        "Inventory management",
        "Warehouse management",
      ],
    },
    { label: "Equipment", items: ["Forklift", "Pallet jack", "RF scanner"] },
    { label: "Safety", items: ["OSHA"] },
  ],
  tips: [
    {
      title: "Use your rate and accuracy",
      text: "Units or cases an hour, accuracy, trailers a shift. Warehouses track these every day, and a supervisor reads them first.",
    },
    {
      title: "Name the equipment",
      text: "Sit-down forklift, reach truck, order picker, pallet jack, RF scanner, the WMS. Say which ones you are trained on, since a site often needs one in particular.",
    },
    {
      title: "Put your safety record in numbers",
      text: "Months or years without an incident, clean audits, a safety committee role. Warehouse work falls under OSHA rules, and employers notice a clean record.",
    },
  ],
  mistakes: [
    {
      title: "“Able to lift 50 pounds”",
      text: "It is a line from the job post, not something you did. If a post asks for it, say it once in the summary and use the bullets for results.",
    },
    {
      title: "Calling forklift training a license",
      text: "In the US there is no state forklift license: under OSHA rules, your employer trains and evaluates you on each type of truck. Write the equipment you are trained on, who trained you and the year.",
    },
    {
      title: "Leaving out temp agency work",
      text: "Agency assignments count. List the agency with the sites you worked at, and the rates you hit there.",
    },
  ],
  faq: [
    {
      question: "What should a warehouse worker resume include?",
      answer:
        "The type of warehouse, your pick or load rates, accuracy, the equipment and scanners you used, the shifts and overtime you can work, and your safety record.",
    },
    {
      question: "Do I need a forklift certification to work in a warehouse?",
      answer:
        "Not for every warehouse job, but you need training to drive one. Under OSHA rules your employer must train and evaluate you, and evaluate you again at least every 3 years. Many warehouses train new hires on site.",
    },
    {
      question: "How do I move up from warehouse associate?",
      answer:
        "Show lead work: training new hires, cycle counts, inventory control, covering dock or shipping lead shifts. Numbers on rate, accuracy and safety make the case for a lead role.",
    },
  ],
  related: ["truck-driver", "operations-manager", "cashier"],
} as const satisfies RoleExample;
