import type { RoleExample } from "../types";

export const mechanicalEngineer = {
  slug: "mechanical-engineer",
  role: "Mechanical engineer",
  occupation: "17-2141.00",
  titles: ["Mechanical Engineer", "Mechanical Design Engineer", "Senior Mechanical Engineer"],
  updated: "2026-12-10",
  card: "Parts designed, costs cut and failures solved, from CAD model to production.",
  description:
    "A mechanical engineer resume example with lines on design, analysis and cost in numbers, plus the CAD, FEA and GD&T skills engineering posts ask for.",
  intro:
    "A mechanical engineer's resume often reads like a software list: SolidWorks, Ansys, MATLAB. Hiring managers want to see what you built with them. This example follows parts from model to production and measures each one in cost, weight, test time and failures solved.",
  person:
    "Erin is made up: a mechanical engineer with 7 years designing office chairs and then industrial conveyors in Grand Rapids. Names, companies and numbers are invented.",
  resume: {
    title: "Mechanical engineer resume",
    template: "minimal",
    basics: {
      name: "Erin Walsh",
      headline: "Senior Mechanical Engineer",
      email: "erin.walsh@example.com",
      phone: "+1 616 555 0138",
      location: "Grand Rapids, MI",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/erin-walsh" }],
    },
    summary:
      "Mechanical engineer with 7 years taking furniture and conveyor parts from first sketch to production. Designs in SolidWorks, checks the work with FEA and test data, and works with the shop floor so parts are easy to build.",
    experience: [
      {
        company: "Haverstrand Conveyors",
        title: "Senior Mechanical Engineer",
        location: "Grand Rapids, MI",
        startDate: "Jan 2023",
        endDate: "Present",
        bullets: [
          "Redesigned a conveyor drive mount in SolidWorks, cutting the part count from 14 to 8 and the unit cost by $46 across 2,400 units a year.",
          "Ran FEA in Ansys on a new frame, removing 12% of the steel weight while keeping a safety factor of 2.5 under full load.",
          "Led the root cause analysis on bearing failures at 3 customer sites, and a shaft tolerance change ended the warranty claims within 2 quarters.",
          "Set GD&T on 120 drawings with the machine shop, dropping first-article rejects from 9% to 2%.",
        ],
      },
      {
        company: "Quillon Seating Works",
        title: "Mechanical Design Engineer",
        location: "Grand Rapids, MI",
        startDate: "Jun 2019",
        endDate: "Dec 2022",
        bullets: [
          "Designed the tilt mechanism for an office chair line that sold 40,000 units in its first year, taking it from sketch to production in 11 months.",
          "Built a MATLAB model of seat spring fatigue, which cut physical test rounds from 6 to 3 and saved 5 weeks per launch.",
        ],
      },
    ],
    education: [
      {
        school: "Wexmoor State University",
        degree: "B.S.",
        field: "Mechanical Engineering",
        startDate: "2015",
        endDate: "2019",
      },
    ],
    skills: [
      {
        label: "Design",
        items: ["SolidWorks", "AutoCAD", "GD&T", "Tolerance stack-ups", "Design for manufacturing"],
      },
      { label: "Analysis", items: ["FEA", "Ansys", "MATLAB", "Root cause analysis"] },
      { label: "Production", items: ["Prototyping", "Lean", "Six Sigma"] },
    ],
    certifications: [
      {
        name: "Certified SOLIDWORKS Professional (CSWP)",
        issuer: "Dassault Systèmes",
        date: "2021",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for designing conveyor parts.",
      strong:
        "Redesigned a conveyor drive mount in SolidWorks, cutting the part count from 14 to 8 and the unit cost by $46 across 2,400 units a year.",
    },
    {
      weak: "Performed FEA on new designs.",
      strong:
        "Ran FEA in Ansys on a new frame, removing 12% of the steel weight while keeping a safety factor of 2.5 under full load.",
    },
    {
      weak: "Worked on root cause analysis for field failures.",
      strong:
        "Led the root cause analysis on bearing failures at 3 customer sites, and a shaft tolerance change ended the warranty claims within 2 quarters.",
    },
  ],
  skills: [
    { label: "CAD and drawings", items: ["SolidWorks", "AutoCAD", "CATIA", "GD&T"] },
    { label: "Analysis", items: ["FEA", "Ansys", "MATLAB"] },
    {
      label: "Manufacturing",
      items: ["Lean", "Six Sigma", "Prototyping", "Root cause analysis"],
    },
  ],
  tips: [
    {
      title: "Show the part, not the software",
      text: "Name what you designed, what it does, and where it ended up. A tool list is easy to copy; a drive mount that cost less and shipped by the thousand is not.",
    },
    {
      title: "Give each design a result",
      text: "Cost per unit, weight, part count, test time, warranty claims, reject rate. Pick the one that mattered most for that part and give a before and after.",
    },
    {
      title: "List the FE or PE where it applies",
      text: "Consulting, HVAC and building work often ask for a PE license, while many product design jobs do not. If you passed the FE exam or hold a PE, list it with the state and year.",
    },
  ],
  mistakes: [
    {
      title: "A wall of tools",
      text: "Ten CAD and analysis packages in a row tell a reader little. Lead with the ones the post names, and show them at work inside your bullets.",
    },
    {
      title: "School projects ahead of real ones",
      text: "Once you have a few years of work, a senior design project belongs in one line or nowhere. Put shipped parts and solved failures first.",
    },
    {
      title: "Leaving out the shop floor",
      text: "Design that is hard to build costs money. If you worked with machinists, suppliers or the line to make a part easier to make, say what changed.",
    },
  ],
  faq: [
    {
      question: "What should a mechanical engineer resume include?",
      answer:
        "The parts or systems you designed, the CAD and analysis tools you used on them, results in cost, weight or failures, your degree, and any FE, PE or CAD certification.",
    },
    {
      question: "Should I add a portfolio to a mechanical engineering resume?",
      answer:
        "A link to a short portfolio with renders, drawings or test photos can help, as long as you only show work you are allowed to share. Check with your employer before using their designs.",
    },
    {
      question: "How do I show design work that was under NDA?",
      answer:
        "Describe the part by its job, not its name, such as “a conveyor drive mount”, and keep the numbers in percentages or ranges if exact figures are private.",
    },
  ],
  related: ["civil-engineer", "electrician", "project-manager"],
} as const satisfies RoleExample;
