import type { RoleExample } from "../types";

export const itSupport = {
  slug: "it-support",
  role: "IT support specialist",
  occupation: "15-1232.00",
  titles: ["IT Support Specialist", "Help Desk Technician", "Desktop Support Technician"],
  updated: "2026-12-10",
  card: "Tickets solved, devices set up and repeat problems removed, from help desk to desktop support.",
  description:
    "An IT support resume example with lines on tickets, device setup and first-call fixes in numbers, plus the help desk and Microsoft 365 skills posts want.",
  intro:
    "IT support resumes often stop at “resolved tickets and set up laptops”. Every help desk does that. What a hiring manager wants to see is how many, how fast, and which problems stopped coming back. This example counts tickets, setup time and the fixes that cut repeat calls.",
  person:
    "Brian is made up: an IT support specialist with 7 years, from a print company's help desk to desktop support at an insurer in Des Moines. Names, companies and numbers are invented.",
  resume: {
    title: "IT support resume",
    template: "classic",
    basics: {
      name: "Brian Novak",
      headline: "IT Support Specialist",
      email: "brian.novak@example.com",
      phone: "+1 515 555 0191",
      location: "Des Moines, IA",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/brian-novak" }],
    },
    summary:
      "IT support specialist with 7 years on help desk and desktop support for offices of 200 to 600 people. Fixes problems on the first call when he can, manages Windows and Mac fleets, and writes the guides that keep the same tickets from coming back.",
    experience: [
      {
        company: "Quenby Mutual Insurance",
        title: "IT Support Specialist",
        location: "Des Moines, IA",
        startDate: "Mar 2022",
        endDate: "Present",
        bullets: [
          "Resolved about 25 tickets a day in ServiceNow for 600 staff, keeping first-contact resolution at 78% and user ratings at 4.7 out of 5.",
          "Moved 450 Windows laptops into Intune and 80 Macs into Jamf, cutting new-device setup from 3 hours to 40 minutes.",
          "Wrote 60 knowledge base articles on password, VPN and printer issues, which cut those tickets by 30% in 6 months.",
          "Removed 1,200 stale Active Directory accounts with a PowerShell script, closing a gap the yearly audit had flagged.",
        ],
      },
      {
        company: "Omnifold Print Services",
        title: "Help Desk Technician",
        location: "Des Moines, IA",
        startDate: "Jul 2019",
        endDate: "Feb 2022",
        bullets: [
          "Answered 40 calls and chats a day for 3 offices, sending fewer than 10% of tickets on to the network team.",
          "Set up laptops, phones and Microsoft 365 accounts for 150 new hires, with each one ready on the first morning.",
        ],
      },
    ],
    education: [
      {
        school: "Ravenhurst Community College",
        degree: "A.A.S.",
        field: "Information Technology",
        startDate: "2017",
        endDate: "2019",
      },
    ],
    skills: [
      {
        label: "Support",
        items: ["Help desk", "Desktop support", "ServiceNow", "ITIL", "Remote support"],
      },
      {
        label: "Systems",
        items: [
          "Windows 11",
          "macOS",
          "Active Directory",
          "Microsoft 365",
          "Intune",
          "Jamf",
          "PowerShell",
        ],
      },
    ],
    certifications: [
      { name: "CompTIA A+", issuer: "CompTIA", date: "2019" },
      { name: "ITIL 4 Foundation", issuer: "PeopleCert", date: "2023" },
    ],
  },
  lines: [
    {
      weak: "Responsible for help desk tickets.",
      strong:
        "Resolved about 25 tickets a day in ServiceNow for 600 staff, keeping first-contact resolution at 78% and user ratings at 4.7 out of 5.",
    },
    {
      weak: "Set up new laptops for employees.",
      strong:
        "Moved 450 Windows laptops into Intune and 80 Macs into Jamf, cutting new-device setup from 3 hours to 40 minutes.",
    },
    {
      weak: "Assisted with Active Directory cleanup.",
      strong:
        "Removed 1,200 stale Active Directory accounts with a PowerShell script, closing a gap the yearly audit had flagged.",
    },
  ],
  skills: [
    { label: "Support", items: ["Help desk", "Technical support", "ITIL", "ServiceNow"] },
    {
      label: "Systems",
      items: ["Active Directory", "Microsoft 365", "Intune", "Jamf", "macOS", "Linux"],
    },
    { label: "Scripting", items: ["PowerShell"] },
  ],
  tips: [
    {
      title: "Use the numbers your desk tracks",
      text: "Tickets a day, first-contact resolution, time to resolve, user ratings, escalation rate. If you are not sure of an exact figure, use a range you can explain in an interview.",
    },
    {
      title: "Name the systems you run",
      text: "Write the exact names: Microsoft 365, Active Directory, Intune, Jamf, ServiceNow. Posts list them, and a recruiter will look for the same words.",
    },
    {
      title: "Show the fixes that stuck",
      text: "A script, a guide or a setup change that made a whole kind of ticket go away is what moves you from help desk to systems work. Give it its own line.",
    },
  ],
  mistakes: [
    {
      title: "“Provided technical support to end users”",
      text: "That is the job title in a sentence. Say how many users, which problems and what came of it.",
    },
    {
      title: "A list of every system you have touched",
      text: "Old operating systems and tools nobody uses push the current ones down. Keep what the post asks for and what you used in the last few years.",
    },
    {
      title: "Leaving out certifications",
      text: "Many help desk posts ask for CompTIA A+ or similar. If you have one, put it where it is seen, with the year; if you are studying for one, say so.",
    },
  ],
  faq: [
    {
      question: "What should an IT support resume include?",
      answer:
        "The size of the user base you supported, the systems and tools you work with, your ticket numbers, the fixes that cut repeat problems, and any certifications such as CompTIA A+.",
    },
    {
      question: "Do I need a certification for an IT support job?",
      answer:
        "Not always, but many entry-level posts ask for CompTIA A+ or count it in your favor. Hands-on experience, even from a home lab or volunteer work, also helps when you list it clearly.",
    },
    {
      question: "How do I move from help desk to a systems or network role?",
      answer:
        "Show the deeper work you already do: scripts, device management, account cleanups, network fixes. Then add the certification or lab work that fits the role you want.",
    },
  ],
  related: ["customer-support", "devops-engineer", "software-engineer"],
} as const satisfies RoleExample;
