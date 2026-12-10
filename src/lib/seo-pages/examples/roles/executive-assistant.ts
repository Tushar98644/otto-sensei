import type { RoleExample } from "../types";

export const executiveAssistant = {
  slug: "executive-assistant",
  role: "Executive assistant",
  occupation: "43-6011.00",
  titles: ["Executive Assistant", "Executive Administrative Assistant", "Executive Secretary"],
  updated: "2026-12-10",
  card: "A CEO's calendar, board meetings, travel and the confidential work in between.",
  description:
    "An executive assistant resume example with lines on CEO calendars, board meetings and travel in numbers, plus the office and planning skills posts ask for.",
  intro:
    "An executive assistant is judged by how smoothly an executive's week runs and how safely their private work is kept. Those are hard to see on a page unless you count them. This example measures the calendar, the board meetings, the trips and the confidential projects.",
  person:
    "Vanessa is made up: an executive assistant with 8 years, now supporting the CEO of a logistics company in Stamford. Names, companies and numbers are invented.",
  resume: {
    title: "Executive assistant resume",
    template: "classic",
    basics: {
      name: "Vanessa Doyle",
      headline: "Executive Assistant to the CEO",
      email: "vanessa.doyle@example.com",
      phone: "+1 203 555 0174",
      location: "Stamford, CT",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/vanessa-doyle" }],
    },
    summary:
      "Executive assistant with 8 years supporting senior leaders, now the right hand of a CEO and a board of 9. Runs the calendar, the board cycle and the travel, and keeps confidential deal and people files locked down.",
    experience: [
      {
        company: "Mossgate Logistics Holdings",
        title: "Executive Assistant to the CEO",
        location: "Stamford, CT",
        startDate: "Jan 2022",
        endDate: "Present",
        bullets: [
          "Ran the calendar for the CEO and 4 direct reports, cutting reschedules from 20 a month to 6 by setting standing rules for meeting length and prep time.",
          "Prepared 8 board meetings a year, sending board books 7 days ahead every time and taking minutes the board approved without edits.",
          "Planned 70 domestic and international trips a year, rebooking within the hour when flights fell through and keeping travel spend 9% under budget.",
          "Managed confidential files for 2 acquisitions, setting up a locked SharePoint site with access limited to 7 people and no leaks before the announcements.",
        ],
      },
      {
        company: "Tamberlane Medical Devices",
        title: "Executive Administrative Assistant",
        location: "Norwalk, CT",
        startDate: "Jun 2018",
        endDate: "Dec 2021",
        bullets: [
          "Supported 3 vice presidents with calendars, expense reports and travel, closing each expense report within 5 days of the trip.",
          "Organized a 2-day leadership offsite for 45 people, from venue to agenda, finishing $8,000 under budget.",
        ],
      },
    ],
    education: [
      {
        school: "Larkspur Hollow College",
        degree: "B.A.",
        field: "Communications",
        startDate: "2014",
        endDate: "2018",
      },
    ],
    skills: [
      {
        label: "Executive support",
        items: [
          "Calendar management",
          "Board meeting preparation",
          "Minute taking",
          "Travel planning",
          "Event planning",
          "Confidential records",
        ],
      },
      {
        label: "Tools",
        items: ["Microsoft Office", "Outlook", "PowerPoint", "Excel", "SharePoint", "Concur"],
      },
    ],
    certifications: [
      {
        name: "Certified Administrative Professional (CAP)",
        issuer: "IAAP",
        date: "2022",
      },
    ],
  },
  lines: [
    {
      weak: "Managed the CEO's calendar.",
      strong:
        "Ran the calendar for the CEO and 4 direct reports, cutting reschedules from 20 a month to 6 by setting standing rules for meeting length and prep time.",
    },
    {
      weak: "Assisted with board meeting preparation.",
      strong:
        "Prepared 8 board meetings a year, sending board books 7 days ahead every time and taking minutes the board approved without edits.",
    },
    {
      weak: "Responsible for travel arrangements.",
      strong:
        "Planned 70 domestic and international trips a year, rebooking within the hour when flights fell through and keeping travel spend 9% under budget.",
    },
  ],
  skills: [
    {
      label: "Executive support",
      items: ["Calendar management", "Minute taking", "Event planning", "Project management"],
    },
    {
      label: "Office tools",
      items: ["Microsoft Office", "Google Workspace", "Excel", "PowerPoint", "SharePoint"],
    },
    { label: "Budgets", items: ["Budgeting"] },
  ],
  tips: [
    {
      title: "Name who you supported",
      text: "Say the title of each executive and the size of the company or team. Supporting a CEO and a board is a different job from supporting a department, and the reader should see it at once.",
    },
    {
      title: "Count the cycles you run",
      text: "Board meetings a year, trips, events, meetings booked a week. Then add what got better: fewer reschedules, books sent earlier, spend under budget.",
    },
    {
      title: "Show trust without giving away secrets",
      text: "Say you handled confidential work, such as deals, legal matters or people files, and how you kept it safe. Leave out names, figures and anything your employer has not made public.",
    },
  ],
  mistakes: [
    {
      title: "Reading like an admin job",
      text: "Filing, phones and supplies are part of the work, but they hide the executive side. Lead with the calendar, the board, the travel and the projects you ran for leaders.",
    },
    {
      title: "Words like “gatekeeper” and “go-to person”",
      text: "They sound good and prove nothing. A line on how you cut reschedules or got board books out a week early says the same thing with evidence.",
    },
    {
      title: "Leaving out the tools",
      text: "Executive offices run on Outlook or Google calendars, expense systems, and board or document portals. Name the ones you use daily, especially the ones the post lists.",
    },
  ],
  faq: [
    {
      question: "What should an executive assistant resume include?",
      answer:
        "The executives you supported and their titles, the calendar, travel, board and event work you ran, the confidential work you handled, your office tools, and numbers for each.",
    },
    {
      question:
        "How is an executive assistant resume different from an administrative assistant resume?",
      answer:
        "It centers on one or a few senior leaders instead of a whole office. Show the board cycle, high-stakes travel, private projects and the judgment calls you make for an executive.",
    },
    {
      question: "Is a certification worth adding?",
      answer:
        "It can help, but it is rarely required. A credential such as the IAAP's CAP shows you take the craft seriously; experience supporting senior leaders still matters most.",
    },
  ],
  related: ["administrative-assistant", "receptionist", "operations-manager"],
} as const satisfies RoleExample;
