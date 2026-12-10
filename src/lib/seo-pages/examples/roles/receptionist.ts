import type { RoleExample } from "../types";

export const receptionist = {
  slug: "receptionist",
  role: "Receptionist",
  occupation: "43-4171.00",
  titles: ["Receptionist", "Front Office Receptionist", "Corporate Receptionist"],
  updated: "2026-12-10",
  card: "Calls, visitors and calendars handled well, the first impression of an office.",
  description:
    "A receptionist resume example with lines on calls, visitors and scheduling in numbers, plus the customer service and Microsoft Office skills posts ask for.",
  intro:
    "The receptionist is the first person a client meets and the voice on the main line. A good resume shows how busy that desk is and how well you run it: calls a day, visitors, rooms booked, and the small systems that keep the office calm.",
  person:
    "Jenna is made up: a front office receptionist with 6 years at a car dealership and a law firm in Tampa. Names, companies and numbers are invented.",
  resume: {
    title: "Receptionist resume",
    template: "classic",
    basics: {
      name: "Jenna Morales",
      headline: "Front Office Receptionist",
      email: "jenna.morales@example.com",
      phone: "+1 813 555 0157",
      location: "Tampa, FL",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/jenna-morales" }],
    },
    summary:
      "Front office receptionist with 6 years at busy front desks, bilingual in English and Spanish. Keeps the phones answered, visitors welcomed, and meeting rooms and calendars in order for a 70-person office.",
    experience: [
      {
        company: "Halberd & Quince Law Group",
        title: "Front Office Receptionist",
        location: "Tampa, FL",
        startDate: "Feb 2022",
        endDate: "Present",
        bullets: [
          "Answer 80 to 100 calls a day on a 12-line phone system for 25 attorneys, routing each call in under a minute and taking clear messages.",
          "Greeted and signed in about 40 clients and visitors a day, cutting lobby wait times from 12 minutes to 5 with a text-on-arrival setup.",
          "Booked 6 meeting rooms in Outlook for 70 staff, ending double bookings that had come up about 3 times a week.",
          "Wrote a front desk guide with 30 common requests, so temps covered the desk alone after a 1-day handover.",
        ],
      },
      {
        company: "Gullhaven Motors",
        title: "Receptionist",
        location: "Clearwater, FL",
        startDate: "Jun 2019",
        endDate: "Jan 2022",
        bullets: [
          "Answered 120 calls a day in English and Spanish for sales and service, and booked 35 service visits a day in the dealer system.",
          "Called customers 1 day before service visits, which cut no-shows from 14% to 6% in 4 months.",
        ],
      },
    ],
    education: [
      {
        school: "Bayshore Palmetto State College",
        degree: "A.A.",
        field: "Business Administration",
        startDate: "2017",
        endDate: "2019",
      },
    ],
    skills: [
      {
        label: "Front desk",
        items: [
          "Multi-line phones",
          "Visitor check-in",
          "Calendar management",
          "Data entry",
          "Mail and couriers",
          "Customer service",
        ],
      },
      {
        label: "Software",
        items: ["Microsoft Outlook", "Microsoft Word", "Excel", "Microsoft Teams"],
      },
      { label: "Languages", items: ["English", "Spanish"] },
    ],
  },
  lines: [
    {
      weak: "Answered phones and greeted visitors.",
      strong:
        "Greeted and signed in about 40 clients and visitors a day, cutting lobby wait times from 12 minutes to 5 with a text-on-arrival setup.",
    },
    {
      weak: "Responsible for booking meeting rooms.",
      strong:
        "Booked 6 meeting rooms in Outlook for 70 staff, ending double bookings that had come up about 3 times a week.",
    },
    {
      weak: "Friendly and professional with excellent communication skills.",
      strong:
        "Called customers 1 day before service visits, which cut no-shows from 14% to 6% in 4 months.",
    },
  ],
  skills: [
    {
      label: "Front desk",
      items: ["Customer service", "Calendar management", "Data entry", "Event planning"],
    },
    {
      label: "Office software",
      items: ["Microsoft Office", "Microsoft Word", "Excel", "Microsoft 365", "Google Workspace"],
    },
  ],
  tips: [
    {
      title: "Show how busy your desk is",
      text: "Calls a day, lines on the phone, visitors, the size of the office. These numbers tell an office manager you can handle their front desk on a busy morning.",
    },
    {
      title: "Name the systems you run",
      text: "Phone systems, visitor sign-in, room booking, scheduling or practice software. A front desk that already knows the tools needs less training.",
    },
    {
      title: "List your languages",
      text: "Many front desks serve callers in more than one language. Name each one you can help callers in, in the summary and skills.",
    },
  ],
  mistakes: [
    {
      title: "Only “answered phones”",
      text: "Every receptionist answers phones. Add how many, for how many people, and what you set up that made it easier.",
    },
    {
      title: "Stock phrases for soft skills",
      text: "“Friendly and professional” is on most front desk resumes. Fewer no-shows or shorter lobby waits prove it.",
    },
    {
      title: "Leaving out what you did off the phone",
      text: "Mail, deliveries, supply orders, meeting setup and new hire badges are real work. One line with numbers shows you run the office, not only the desk.",
    },
  ],
  faq: [
    {
      question: "What should a receptionist resume include?",
      answer:
        "The kind of office, call and visitor volume, the phone and scheduling systems you used, your office software, any languages, and the tasks you took off other people's plates.",
    },
    {
      question: "How do I write a receptionist resume with no experience?",
      answer:
        "Lead with customer service work from retail, food service or a call center. Show volume and how you handled busy times, and add your typing, Microsoft Office or Google Workspace skills.",
    },
    {
      question: "How do I move from receptionist to administrative assistant?",
      answer:
        "Show the admin work you already do: calendars, travel, supply orders, data entry and reports. Give each a number, and say the role you want in your summary.",
    },
  ],
  related: ["administrative-assistant", "medical-assistant", "executive-assistant"],
} as const satisfies RoleExample;
