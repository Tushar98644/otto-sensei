import type { RoleExample } from "../types";

export const paralegal = {
  slug: "paralegal",
  role: "Paralegal",
  occupation: "23-2011.00",
  titles: ["Paralegal", "Legal Assistant", "Litigation Paralegal"],
  updated: "2026-12-10",
  card: "Discovery, deadlines, research and trial prep, measured in cases and documents.",
  description:
    "A paralegal resume example with lines on discovery, court deadlines and trial prep in numbers, plus the legal research and e-discovery skills firms want.",
  intro:
    "Paralegal work is easy to describe and hard to measure: drafting, research, discovery, filing. Attorneys hiring a paralegal want to know the size of the caseload, the volume of documents, and whether deadlines were ever missed. This example counts all three.",
  person:
    "Denise is made up: a litigation paralegal with 9 years, first as a legal assistant at a small firm and then on product liability cases at a mid-size firm in Wilmington. Names, companies and numbers are invented.",
  resume: {
    title: "Paralegal resume",
    template: "classic",
    basics: {
      name: "Denise Harmon",
      headline: "Litigation Paralegal, CP",
      email: "denise.harmon@example.com",
      phone: "+1 302 555 0186",
      location: "Wilmington, DE",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/denise-harmon" }],
    },
    summary:
      "Litigation paralegal with 9 years in civil defense, from intake to trial. Runs discovery for large document sets, keeps court deadlines for busy attorneys, and drafts clean first versions so lawyers spend their time on strategy.",
    experience: [
      {
        company: "Ashgrove Pruitt & Lyle LLP",
        title: "Litigation Paralegal",
        location: "Wilmington, DE",
        startDate: "Feb 2021",
        endDate: "Present",
        bullets: [
          "Managed discovery for 18 product liability cases, coding 220,000 documents in Relativity with 2 attorneys and meeting every production deadline.",
          "Built trial binders and exhibit lists for 4 jury trials, with every exhibit ready and in order on the first day.",
          "Wrote a template library for discovery responses and subpoenas, cutting attorney edit time per draft from 90 minutes to 40.",
          "Ran Westlaw and LexisNexis research for 12 motions, pulling and cite-checking 300 cases before filing.",
        ],
      },
      {
        company: "Dunmore & Kittredge PLLC",
        title: "Legal Assistant",
        location: "Wilmington, DE",
        startDate: "Jun 2017",
        endDate: "Jan 2021",
        bullets: [
          "Kept the court calendar for 5 attorneys and 400 open matters, with zero missed filing deadlines in 3 years.",
          "Prepared and e-filed 900 pleadings in state and federal court, catching 25 formatting and rule errors before submission.",
        ],
      },
    ],
    education: [
      {
        school: "Bramwell Community College",
        degree: "Certificate",
        field: "Paralegal Studies",
        startDate: "2016",
        endDate: "2017",
      },
      {
        school: "Thornfield University",
        degree: "B.A.",
        field: "Political Science",
        startDate: "2012",
        endDate: "2016",
      },
    ],
    skills: [
      {
        label: "Litigation",
        items: [
          "Discovery",
          "Legal research",
          "Cite-checking",
          "Trial preparation",
          "E-filing",
          "Docketing",
        ],
      },
      {
        label: "Tools",
        items: ["Westlaw", "LexisNexis", "Relativity", "Clio", "Microsoft Word", "Excel"],
      },
    ],
    certifications: [{ name: "Certified Paralegal (CP)", issuer: "NALA", date: "2019" }],
  },
  lines: [
    {
      weak: "Responsible for discovery and document review.",
      strong:
        "Managed discovery for 18 product liability cases, coding 220,000 documents in Relativity with 2 attorneys and meeting every production deadline.",
    },
    {
      weak: "Assisted attorneys with legal research.",
      strong:
        "Ran Westlaw and LexisNexis research for 12 motions, pulling and cite-checking 300 cases before filing.",
    },
    {
      weak: "Handled court deadlines for the team.",
      strong:
        "Kept the court calendar for 5 attorneys and 400 open matters, with zero missed filing deadlines in 3 years.",
    },
  ],
  skills: [
    {
      label: "Legal work",
      items: ["Legal research", "Legal writing", "E-discovery", "Case management"],
    },
    { label: "Research tools", items: ["Westlaw", "LexisNexis"] },
    { label: "Office tools", items: ["Microsoft Word", "Excel", "Microsoft Office"] },
  ],
  tips: [
    {
      title: "Name the practice area",
      text: "Litigation, corporate, real estate, family and immigration work use different skills. Put the area in your headline and summary so an attorney sees the fit at once.",
    },
    {
      title: "Count cases, documents and deadlines",
      text: "Open matters you supported, documents reviewed, filings made, trials prepared. A clean deadline record is one of the strongest lines a paralegal can write.",
    },
    {
      title: "List the platforms by name",
      text: "Firms often name their research, review and case management tools in the post. Write the exact names, such as Westlaw, Relativity or Clio, so a recruiter can match them.",
    },
  ],
  mistakes: [
    {
      title: "Calling yourself a lawyer's right hand",
      text: "Every paralegal resume says it. Show it instead with the caseload you carried and the drafts that needed less editing.",
    },
    {
      title: "Naming clients or case details",
      text: "Client names and case facts are confidential. Describe matters by type and size, such as “18 product liability cases”, and leave out anything not public.",
    },
    {
      title: "Claiming work only a lawyer can do",
      text: "Paralegals work under an attorney's supervision and cannot give legal advice. Write “drafted” and “researched” rather than “advised clients”, so the resume stays accurate.",
    },
  ],
  faq: [
    {
      question: "What should a paralegal resume include?",
      answer:
        "Your practice area, caseload, the drafting, research and discovery work you do, your deadline record, the legal software you use, and any paralegal certificate or credential.",
    },
    {
      question: "Do paralegals need a certification?",
      answer:
        "Most states do not license paralegals, and employers set their own requirements. A paralegal certificate or a voluntary credential, such as NALA's CP or NFPA's RP, can still help. Check your state's rules, since a few have their own requirements.",
    },
    {
      question: "How do I move from legal assistant to paralegal?",
      answer:
        "Show the substantive work you already do: drafting, research, discovery, trial prep. Give numbers for each, and add a paralegal certificate if the firms you want ask for one.",
    },
  ],
  related: ["executive-assistant", "administrative-assistant", "hr"],
} as const satisfies RoleExample;
