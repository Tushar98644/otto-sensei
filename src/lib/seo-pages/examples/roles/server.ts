import type { RoleExample } from "../types";

export const server = {
  slug: "server",
  role: "Server",
  occupation: "35-3031.00",
  titles: ["Server", "Restaurant Server", "Waiter"],
  updated: "2026-12-10",
  card: "Covers, check average and private events, from a diner to a busy bistro.",
  description:
    "A server resume example with lines that show covers, check average and events, plus the service, POS and food safety skills restaurant posts ask for.",
  intro:
    "Restaurant managers hire servers for three things: how many tables they can carry, how they sell, and how they keep guests safe and happy. A server resume that puts numbers on each reads like a strong shift report. This example moves from a breakfast diner to a full-service bistro.",
  person:
    "Tessa is made up: a server with 6 years in a diner and a 140-seat bistro in Oakland. Names, companies and numbers are invented.",
  resume: {
    title: "Server resume",
    template: "classic",
    basics: {
      name: "Tessa Albright",
      headline: "Restaurant Server",
      email: "tessa.albright@example.com",
      phone: "+1 510 555 0142",
      location: "Oakland, CA",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/tessa-albright" }],
    },
    summary:
      "Server with 6 years in high-volume dining, now working a 140-seat bistro with a full bar. Keeps a big section moving, sells the menu with care, and takes allergies and alcohol service seriously.",
    experience: [
      {
        company: "Lantern & Lark Bistro",
        title: "Server",
        location: "Oakland, CA",
        startDate: "Apr 2023",
        endDate: "Present",
        bullets: [
          "Serve 6 to 8 tables a shift in a 140-seat dining room, averaging 55 covers on Friday and Saturday nights.",
          "Raised the average check from $38 to $46 per guest by suggesting wine pairings and the chef's specials.",
          "Ran 12 private events of 20 to 60 guests, from menu setup with the chef to the final bill.",
          "Trained 7 new servers on Toast, the wine list and allergy procedures, with no allergy errors in their first month.",
        ],
      },
      {
        company: "Mossgate Diner",
        title: "Server",
        location: "Oakland, CA",
        startDate: "Jun 2020",
        endDate: "Mar 2023",
        bullets: [
          "Covered a 7-table section on the weekend breakfast rush, turning tables in about 40 minutes with a 4.8 rating in guest surveys.",
          "Opened the diner 3 mornings a week, setting up 60 seats and the coffee station before the 6 a.m. open.",
        ],
      },
    ],
    education: [
      {
        school: "Sierra Bend Community College",
        degree: "A.A.",
        field: "Hospitality Management",
        startDate: "2018",
        endDate: "2020",
      },
    ],
    skills: [
      {
        label: "Service",
        items: ["Customer service", "Upselling", "Wine pairing", "Allergy procedures"],
      },
      { label: "Register", items: ["Toast", "Point of sale", "Cash handling"] },
      { label: "Safety", items: ["Food safety", "Responsible alcohol service"] },
    ],
    certifications: [
      {
        name: "California Food Handler Card",
        issuer: "ServSafe",
        date: "2023",
      },
      {
        name: "Responsible Beverage Service (RBS) Certification",
        issuer: "California Department of Alcoholic Beverage Control",
        date: "2023",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for serving tables in a busy restaurant.",
      strong:
        "Serve 6 to 8 tables a shift in a 140-seat dining room, averaging 55 covers on Friday and Saturday nights.",
    },
    {
      weak: "Helped train new servers.",
      strong:
        "Trained 7 new servers on Toast, the wine list and allergy procedures, with no allergy errors in their first month.",
    },
    {
      weak: "Assisted with private events.",
      strong:
        "Ran 12 private events of 20 to 60 guests, from menu setup with the chef to the final bill.",
    },
  ],
  skills: [
    { label: "Service", items: ["Customer service", "Upselling", "Food safety"] },
    { label: "Register", items: ["Point of sale", "Cash handling"] },
    { label: "Certifications", items: ["ServSafe"] },
  ],
  tips: [
    {
      title: "Give the size of the room and your section",
      text: "Seats, tables in your section and covers a night tell a manager how much you can carry. A 40-seat café and a 300-seat steakhouse are different jobs.",
    },
    {
      title: "Show you sell, kindly",
      text: "Check average, wine or dessert sales, specials. Owners look for servers who raise the check without pushing, so give a before and after.",
    },
    {
      title: "List your food and alcohol cards",
      text: "Many states and counties require a food handler card, and some require alcohol service training, such as California's RBS. Name each card with its year, and check what your state asks for.",
    },
  ],
  mistakes: [
    {
      title: "“Works well under pressure”",
      text: "Every server can claim it. Your covers on a Saturday night or your table count through the rush shows it.",
    },
    {
      title: "Hiding the casual jobs",
      text: "Diner, café and banquet work all count. Fast, high-volume service is a skill that fine dining managers value too.",
    },
    {
      title: "Saying nothing about allergies or safety",
      text: "Managers worry about allergy mistakes and over-serving. A line on allergy procedures or a food safety card answers that worry before it is asked.",
    },
  ],
  faq: [
    {
      question: "What should a server resume include?",
      answer:
        "The restaurants and their style, your section size and covers, check average or sales, the POS you used, and your food handler and alcohol service cards.",
    },
    {
      question: "Do servers need a certification?",
      answer:
        "It depends on the state and sometimes the county. Many require a food handler card, and some require alcohol server training, such as California's RBS. Check your state and local rules before you apply.",
    },
    {
      question: "How do I move from a diner to fine dining?",
      answer:
        "Show menu and wine knowledge, a steady table count and any events or tasting menus you worked. A short wine course on the resume shows you are building the knowledge.",
    },
  ],
  related: ["bartender", "line-cook", "barista"],
} as const satisfies RoleExample;
