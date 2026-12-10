import type { RoleExample } from "../types";

export const barista = {
  slug: "barista",
  role: "Barista",
  occupation: "35-3023.01",
  titles: ["Barista", "Coffee Barista", "Lead Barista"],
  updated: "2026-12-10",
  card: "Drinks a shift, ticket times and training, from barista to lead barista.",
  description:
    "A barista resume example with lines on drinks a shift, ticket times and training, plus the espresso, latte art and service skills café posts ask for.",
  intro:
    "Café managers hire for speed that still tastes right. A barista resume that counts drinks, ticket times and waste, and names the machine you worked on, answers both halves. This example moves from a small roaster café to a lead role at a busy coffee shop.",
  person:
    "Hana is made up: a lead barista with 4 years in specialty coffee shops in Spokane. Names, companies and numbers are invented.",
  resume: {
    title: "Barista resume",
    template: "compact",
    basics: {
      name: "Hana Matsuda",
      headline: "Lead Barista",
      email: "hana.matsuda@example.com",
      phone: "+1 509 555 0163",
      location: "Spokane, WA",
      links: [{ label: "Instagram", url: "instagram.example.com/hana.pours" }],
    },
    summary:
      "Barista with 4 years in specialty coffee, now leading the morning shift at a café serving 600 drinks a day. Quick on the bar, picky about extraction and milk, and patient when teaching new baristas.",
    experience: [
      {
        company: "Bramblecup Coffee",
        title: "Lead Barista",
        location: "Spokane, WA",
        startDate: "Aug 2024",
        endDate: "Present",
        bullets: [
          "Lead 4 baristas on the morning shift, serving 350 to 400 drinks before noon with ticket times near 3 minutes.",
          "Dial in espresso on 2 grinders each morning, which cut wasted shots from about 40 a day to 15.",
          "Trained 8 new baristas on milk steaming and latte art, and all passed the shop's drink check within 3 weeks.",
          "Cut milk waste by 30% by setting a pitcher size chart and par levels for each shift.",
        ],
      },
      {
        company: "Little Ember Roasters",
        title: "Barista",
        location: "Spokane, WA",
        startDate: "Mar 2022",
        endDate: "Jul 2024",
        bullets: [
          "Made 150 to 200 drinks a shift on a 2-group espresso machine, and knew about 60 regulars by name and order.",
          "Sold 25 pounds of whole bean coffee a week by offering tastings of the week's single origin at the register.",
        ],
      },
    ],
    education: [
      {
        school: "Palouse Ridge Community College",
        degree: "A.A.",
        field: "Liberal Arts",
        startDate: "2020",
        endDate: "2022",
      },
    ],
    skills: [
      {
        label: "Coffee",
        items: ["Espresso extraction", "Latte art", "Milk steaming", "Pour-over"],
      },
      { label: "Service", items: ["Customer service", "Cash handling", "Point of sale"] },
      { label: "Café", items: ["Food safety", "Opening and closing", "Inventory"] },
    ],
    certifications: [
      {
        name: "Washington State Food Worker Card",
        issuer: "Washington State Department of Health",
        date: "2024",
      },
      {
        name: "SCA Barista Skills Foundation",
        issuer: "Specialty Coffee Association",
        date: "2023",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for making espresso drinks.",
      strong:
        "Made 150 to 200 drinks a shift on a 2-group espresso machine, and knew about 60 regulars by name and order.",
    },
    {
      weak: "Helped train new baristas.",
      strong:
        "Trained 8 new baristas on milk steaming and latte art, and all passed the shop's drink check within 3 weeks.",
    },
    {
      weak: "Assisted with ordering and stock.",
      strong:
        "Cut milk waste by 30% by setting a pitcher size chart and par levels for each shift.",
    },
  ],
  skills: [
    { label: "Coffee bar", items: ["Latte art", "Food safety", "Food preparation"] },
    { label: "Service", items: ["Customer service", "Upselling"] },
    { label: "Register", items: ["Point of sale", "Cash handling"] },
  ],
  tips: [
    {
      title: "Count drinks and time",
      text: "Drinks a shift or an hour, ticket times, drive-thru times. A café manager wants speed that still tastes right, so show both.",
    },
    {
      title: "Name your machine and your methods",
      text: "Espresso machine size, grinders, pour-over or batch brew, latte art. Specialty shops read these to see how much training you will need.",
    },
    {
      title: "List your food worker card",
      text: "Many states and counties require a food handler or food worker card for baristas. Name it with its year, and check your local health department's rule.",
    },
  ],
  mistakes: [
    {
      title: "“Coffee lover”",
      text: "Almost every applicant is one. Say what you do with it instead: dialing in, tastings, training new baristas.",
    },
    {
      title: "Leaving out the register and the cleaning",
      text: "Opening, closing, cash and cleaning logs are half the job. One line on them shows a manager you can be trusted with a shift.",
    },
    {
      title: "A list of every drink",
      text: "Managers assume you can make a latte. Spend the space on volume, quality checks and the people you trained.",
    },
  ],
  faq: [
    {
      question: "What should a barista resume include?",
      answer:
        "The cafés and their style, drinks per shift, your machine and coffee skills, register and opening or closing work, and your food worker card.",
    },
    {
      question: "Can I get a barista job with no experience?",
      answer:
        "Many cafés train new hires. Show customer-facing work, any food or cash handling, and the shifts you can work, and mention any coffee course you have taken.",
    },
    {
      question: "Is a barista certificate worth putting on a resume?",
      answer:
        "A course such as the Specialty Coffee Association's barista modules shows interest and basic skills. It counts most at specialty shops; at large chains, experience and availability often count more.",
    },
  ],
  related: ["server", "cashier", "bartender"],
} as const satisfies RoleExample;
