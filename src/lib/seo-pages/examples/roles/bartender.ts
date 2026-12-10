import type { RoleExample } from "../types";

export const bartender = {
  slug: "bartender",
  role: "Bartender",
  occupation: "35-3011.00",
  titles: ["Bartender", "Head Bartender", "Lead Bartender"],
  updated: "2026-12-10",
  card: "Drinks an hour, pour cost and cocktail menus, from a busy bar to head bartender.",
  description:
    "A bartender resume example with lines on drinks an hour, pour cost and cocktail menus, plus the mixology, inventory and service skills bar posts ask for.",
  intro:
    "A bar manager reads a bartender resume for speed, care with stock and judgment with guests. Drinks an hour, pour cost and a clean record on carding show all three. This example moves from a busy oyster bar to running the bar at a cocktail lounge.",
  person:
    "Devon is made up: a head bartender with 6 years behind busy bars in Savannah. Names, companies and numbers are invented.",
  resume: {
    title: "Bartender resume",
    template: "modern",
    basics: {
      name: "Devon Ashby",
      headline: "Head Bartender",
      email: "devon.ashby@example.com",
      phone: "+1 912 555 0151",
      location: "Savannah, GA",
      links: [{ label: "Instagram", url: "instagram.example.com/devon.ashby" }],
    },
    summary:
      "Bartender with 6 years behind high-volume bars, now head bartender at a 90-seat cocktail lounge. Fast on a busy well, careful with every pour, and steady with guests who have had enough.",
    experience: [
      {
        company: "Copper Wren Cocktail Lounge",
        title: "Head Bartender",
        location: "Savannah, GA",
        startDate: "Jan 2024",
        endDate: "Present",
        bullets: [
          "Lead a team of 3 bartenders at a 90-seat lounge doing $1.1M a year in bar sales.",
          "Cut pour cost from 24% to 19% in 8 months by switching to jiggers for every pour and counting bottles weekly.",
          "Wrote 4 seasonal cocktail menus with the chef; the spring menu raised cocktail sales 14% over the year before.",
          "Trained 6 bartenders on the spec book, carding and service limits, with no failed compliance checks.",
        ],
      },
      {
        company: "Bellhaven Oyster Hall",
        title: "Bartender",
        location: "Savannah, GA",
        startDate: "Apr 2020",
        endDate: "Dec 2023",
        bullets: [
          "Made 120 to 150 drinks an hour on weekend nights, working a 14-seat bar and the service well at once.",
          "Sold the most raw bar pairings of 9 bartenders for 2 years by suggesting a wine or beer for each oyster.",
        ],
      },
    ],
    education: [
      {
        school: "Marsh Hollow Technical College",
        degree: "Certificate",
        field: "Hospitality Management",
        startDate: "2018",
        endDate: "2019",
      },
    ],
    skills: [
      {
        label: "Bar",
        items: ["Mixology", "Cocktail menus", "Inventory management", "Pour cost control"],
      },
      { label: "Service", items: ["Customer service", "Upselling", "Cash handling"] },
      { label: "Tools", items: ["Toast", "Point of sale", "Excel"] },
    ],
    certifications: [
      {
        name: "TIPS On-Premise",
        issuer: "Health Communications, Inc.",
        date: "2024",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for making drinks and serving customers.",
      strong:
        "Made 120 to 150 drinks an hour on weekend nights, working a 14-seat bar and the service well at once.",
    },
    {
      weak: "Helped with inventory and ordering.",
      strong:
        "Cut pour cost from 24% to 19% in 8 months by switching to jiggers for every pour and counting bottles weekly.",
    },
    {
      weak: "Worked on new cocktail menus.",
      strong:
        "Wrote 4 seasonal cocktail menus with the chef; the spring menu raised cocktail sales 14% over the year before.",
    },
  ],
  skills: [
    { label: "Bar", items: ["Mixology", "Inventory management", "Upselling"] },
    { label: "Service", items: ["Customer service", "Cash handling", "Point of sale"] },
    { label: "Safety", items: ["Food safety", "ServSafe"] },
  ],
  tips: [
    {
      title: "Measure the bar",
      text: "Seats, drinks an hour, bar sales and pour cost. A bar manager reads those first because they show speed and care with stock at the same time.",
    },
    {
      title: "Show your cocktail range, briefly",
      text: "Name the style of bar and a menu you built or ran. One line on a menu that sold beats a list of every classic you can make.",
    },
    {
      title: "Put the alcohol training in",
      text: "Responsible alcohol service training, such as TIPS, ServSafe Alcohol or a state course, matters to employers, and some states and cities require it. Check the local rule and list the card with its year.",
    },
  ],
  mistakes: [
    {
      title: "“Passionate about craft cocktails”",
      text: "Most bartenders are. A menu you wrote and what it did for sales says the same thing with proof.",
    },
    {
      title: "Leaving out carding and safety",
      text: "Bars take checking IDs and cutting off guests seriously. A line on how you handle both shows the judgment a manager is hiring for.",
    },
    {
      title: "Only the fun parts",
      text: "Bartending is also stocking, counting and closing. Show the inventory and closing work too, especially for head bartender jobs.",
    },
  ],
  faq: [
    {
      question: "What should a bartender resume include?",
      answer:
        "The bars and their style, your volume (drinks an hour, bar sales), cocktail or menu work, pour cost or inventory results, and your alcohol service training.",
    },
    {
      question: "How old do you need to be to bartend?",
      answer:
        "It depends on the state. Many states set 21 as the minimum to tend bar, and some allow younger staff to serve or pour. Check your state's alcohol board before you apply.",
    },
    {
      question: "How do I go from barback to bartender?",
      answer:
        "List the barback job with the bar work you already do: stocking wells, prepping garnishes, covering the service well. Add any bar course or training, and say in your summary that you want bartending shifts.",
    },
  ],
  related: ["server", "barista", "line-cook"],
} as const satisfies RoleExample;
