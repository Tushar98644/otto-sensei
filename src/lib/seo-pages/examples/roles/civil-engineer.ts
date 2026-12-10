import type { RoleExample } from "../types";

export const civilEngineer = {
  slug: "civil-engineer",
  role: "Civil engineer",
  occupation: "17-2051.00",
  titles: ["Civil Engineer", "Structural Engineer", "Project Engineer"],
  updated: "2026-12-10",
  card: "Plans approved, budgets kept and floods modeled, from the field to the PE.",
  description:
    "A civil engineer resume example with lines on site design, drainage and project budgets in numbers, plus the Civil 3D, HEC-RAS and P6 skills posts ask for.",
  intro:
    "Civil engineering resumes tend to list project types: grading, drainage, roads. A hiring manager at a firm or an agency also wants to know how big the projects were, how they went through review, and whether they stayed in budget. This example gives each project a size, a review result and a cost.",
  person:
    "Rafael is made up: a licensed civil engineer with 8 years, first as a project engineer for a road contractor and then in site design at a consulting firm in Stockton. Names, companies and numbers are invented.",
  resume: {
    title: "Civil engineer resume",
    template: "minimal",
    basics: {
      name: "Rafael Ortiz",
      headline: "Civil Engineer, PE",
      email: "rafael.ortiz@example.com",
      phone: "+1 209 555 0129",
      location: "Stockton, CA",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/rafael-ortiz" }],
    },
    summary:
      "Licensed civil engineer with 8 years in site development and road work, from field engineering to design. Draws clean plans in Civil 3D, models drainage in HEC-RAS, and keeps projects inside their fee and schedule.",
    experience: [
      {
        company: "Fennick & Rowe Engineers",
        title: "Civil Engineer",
        location: "Stockton, CA",
        startDate: "Apr 2022",
        endDate: "Present",
        bullets: [
          "Designed grading, storm drain and street plans in Civil 3D for 14 residential and school sites, with 12 approved on the first county review.",
          "Modeled a creek crossing in HEC-RAS and resized the culvert, keeping the 100-year flood off 2 streets and saving $380,000 against the first concept.",
          "Cut review comments per submittal from 35 to 12 by writing a QA checklist for drawings and calculations, now used by 9 engineers.",
          "Managed design fees of up to $600,000 per project and finished 10 of 11 projects within budget.",
        ],
      },
      {
        company: "Calloway Grade Contractors",
        title: "Project Engineer",
        location: "Stockton, CA",
        startDate: "Jun 2018",
        endDate: "Mar 2022",
        bullets: [
          "Tracked the schedule for $25M of road and utility work in Primavera P6, finishing a 2-mile road widening 3 weeks early.",
          "Worked through 300 RFIs and submittals with the designers, keeping the average answer time under 5 days.",
        ],
      },
    ],
    education: [
      {
        school: "Pellham State University",
        degree: "B.S.",
        field: "Civil Engineering",
        startDate: "2014",
        endDate: "2018",
      },
    ],
    skills: [
      {
        label: "Design",
        items: ["Civil 3D", "AutoCAD", "HEC-RAS", "Grading and drainage", "Stormwater design"],
      },
      {
        label: "Project delivery",
        items: ["Primavera P6", "Microsoft Project", "RFIs and submittals", "Cost estimating"],
      },
      { label: "Mapping", items: ["GIS", "Bluebeam"] },
    ],
    certifications: [
      {
        name: "Professional Engineer (PE), Civil",
        issuer: "California Board for Professional Engineers, Land Surveyors, and Geologists",
        date: "2022",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for site grading and drainage plans.",
      strong:
        "Designed grading, storm drain and street plans in Civil 3D for 14 residential and school sites, with 12 approved on the first county review.",
    },
    {
      weak: "Worked on a culvert design for a creek crossing.",
      strong:
        "Modeled a creek crossing in HEC-RAS and resized the culvert, keeping the 100-year flood off 2 streets and saving $380,000 against the first concept.",
    },
    {
      weak: "Handled RFIs and submittals.",
      strong:
        "Worked through 300 RFIs and submittals with the designers, keeping the average answer time under 5 days.",
    },
  ],
  skills: [
    { label: "Design", items: ["Civil 3D", "AutoCAD", "MicroStation", "HEC-RAS", "GIS"] },
    { label: "Project tools", items: ["Primavera P6", "Microsoft Project", "Project management"] },
    { label: "Building models", items: ["Revit", "BIM"] },
  ],
  tips: [
    {
      title: "Size every project",
      text: "Acres, miles, building area or construction cost. A reader can then tell a parking lot from a highway interchange at a glance.",
    },
    {
      title: "Show how plans went through review",
      text: "Agencies and firms both care how many review rounds a set needed. First-review approvals and fewer comments show that your plans are clean.",
    },
    {
      title: "Write the license the way the board does",
      text: "Put PE after your name and list the license with its state and year. If you passed the FE exam but are not licensed yet, list EIT or EI, the term your state uses.",
    },
  ],
  mistakes: [
    {
      title: "Project lists without your part",
      text: "A list of project names does not say what you did on them. For each one, say whether you designed, checked, managed or built it.",
    },
    {
      title: "Leaving out fee and schedule",
      text: "Consulting firms run on fees and hours. If you kept projects in budget or ahead of schedule, give the numbers.",
    },
    {
      title: "Hiding field work",
      text: "Time on site as a project or field engineer is a strength in design. Keep it on the page with RFIs, inspections or schedules you handled.",
    },
  ],
  faq: [
    {
      question: "What should a civil engineer resume include?",
      answer:
        "Your PE or EIT status, the types and sizes of projects you worked on, your role on each, the design and scheduling tools you used, and results such as review rounds, budget and schedule.",
    },
    {
      question: "Do I need a PE license to apply for civil engineering jobs?",
      answer:
        "Not for entry-level roles, which often ask for an EIT or a plan to take the FE exam. Senior roles that sign and seal plans need a PE license in the state where the work is done.",
    },
    {
      question: "Should I split design and construction experience?",
      answer:
        "Keep each job in order, but make the bullets match the job you want. For a design role, lead with plans and models; for a construction role, lead with schedules, RFIs and field work.",
    },
  ],
  related: ["mechanical-engineer", "project-manager", "electrician"],
} as const satisfies RoleExample;
