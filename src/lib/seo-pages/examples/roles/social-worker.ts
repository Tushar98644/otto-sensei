import type { RoleExample } from "../types";

export const socialWorker = {
  slug: "social-worker",
  role: "Social worker",
  occupation: "21-1022.00",
  titles: ["Medical Social Worker", "Clinical Social Worker", "Healthcare Social Worker"],
  updated: "2026-12-10",
  card: "Caseloads, safe discharges and crisis work, from hospital floor to clinic.",
  description:
    "A social worker resume example with lines on caseloads, discharges and crisis work in numbers, plus the LCSW and case management skills posts ask for.",
  intro:
    "Social work resumes often read like a list of duties: assessments, referrals, case notes. Hiring managers want the size of your caseload, the people you served, and what changed for them. This example follows a hospital social worker from her master's to an LCSW.",
  person:
    "Lauren is made up: a licensed clinical social worker with 8 years in a community agency and a hospital in Richmond. Names, companies and numbers are invented.",
  resume: {
    title: "Social worker resume",
    template: "classic",
    basics: {
      name: "Lauren Whitaker",
      headline: "Medical Social Worker, LCSW",
      email: "lauren.whitaker@example.com",
      phone: "+1 804 555 0118",
      location: "Richmond, VA",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/lauren-whitaker" }],
    },
    summary:
      "Licensed clinical social worker with 8 years in community and hospital settings, now on a medical and oncology floor. Plans safe discharges, steadies families in crisis, and knows which local services answer the phone.",
    experience: [
      {
        company: "Jamestown Ridge Medical Center",
        title: "Medical Social Worker, LCSW",
        location: "Richmond, VA",
        startDate: "Jul 2021",
        endDate: "Present",
        bullets: [
          "Carried a caseload of 18 to 22 patients on 2 medical and oncology units, completing psychosocial assessments within 24 hours of each referral.",
          "Planned discharges for about 60 patients a month with nurses and case managers, cutting average discharge delays for placement from 3.1 days to 1.8.",
          "Led crisis intervention for patients and families after new cancer diagnoses or deaths, with about 15 crisis visits a month.",
          "Built a shared list of 120 local housing, transport and food programs with live contacts, now used by all 9 social workers in the hospital.",
        ],
      },
      {
        company: "Quarrystone Commons Family Services",
        title: "Case Manager, LMSW",
        location: "Richmond, VA",
        startDate: "Aug 2018",
        endDate: "Jun 2021",
        bullets: [
          "Managed a caseload of 35 adults with serious mental illness, using motivational interviewing to raise kept appointments from 58% to 79%.",
          "Placed 26 clients in stable housing in 2 years by building ties with 4 local landlords and a rental aid program.",
        ],
      },
    ],
    education: [
      {
        school: "Fallowmere University",
        degree: "MSW",
        field: "Social Work",
        startDate: "2016",
        endDate: "2018",
      },
      {
        school: "Fallowmere University",
        degree: "BSW",
        field: "Social Work",
        startDate: "2012",
        endDate: "2016",
      },
    ],
    skills: [
      {
        label: "Practice",
        items: [
          "Psychosocial assessment",
          "Discharge planning",
          "Crisis intervention",
          "Motivational interviewing",
          "Trauma-informed care",
          "Advance care planning",
        ],
      },
      { label: "Systems", items: ["Epic", "Microsoft Office"] },
    ],
    certifications: [
      {
        name: "Licensed Clinical Social Worker (LCSW)",
        issuer: "Virginia Board of Social Work",
        date: "2021",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for discharge planning.",
      strong:
        "Planned discharges for about 60 patients a month with nurses and case managers, cutting average discharge delays for placement from 3.1 days to 1.8.",
    },
    {
      weak: "Managed a caseload of clients.",
      strong:
        "Managed a caseload of 35 adults with serious mental illness, using motivational interviewing to raise kept appointments from 58% to 79%.",
    },
    {
      weak: "Helped clients find housing.",
      strong:
        "Placed 26 clients in stable housing in 2 years by building ties with 4 local landlords and a rental aid program.",
    },
  ],
  skills: [
    {
      label: "Practice",
      items: [
        "Case management",
        "Crisis intervention",
        "Motivational interviewing",
        "Trauma-informed care",
        "De-escalation",
      ],
    },
    { label: "Licenses", items: ["LCSW", "LMSW"] },
    { label: "Records", items: ["EHR", "Epic", "HIPAA"] },
  ],
  tips: [
    {
      title: "Give your caseload and population",
      text: "How many clients or patients at a time, and who they were: older adults, children and families, people with serious mental illness, patients in a hospital. Those two facts place you fast.",
    },
    {
      title: "Write your license out in full",
      text: "List the license (LMSW, LCSW or your state's title) with its state and year. If you are working toward clinical licensure, say so and how many supervised hours you have.",
    },
    {
      title: "Show outcomes, not only contacts",
      text: "Discharges without delay, housing placements, kept appointments or fewer readmissions show what your work changed. Pick the ones your setting tracks.",
    },
  ],
  mistakes: [
    {
      title: "Writing like a case note",
      text: "Clinical shorthand and long process lists are hard to scan. Use plain words and one result per line.",
    },
    {
      title: "Client details on the page",
      text: "Never include names or stories that could identify a client. Use counts and groups, such as 35 adults with serious mental illness.",
    },
    {
      title: "Leaving out field placements",
      text: "Early in your career, MSW and BSW field placements are real social work. List the agency, the hours, and the population you served.",
    },
  ],
  faq: [
    {
      question: "What should a social worker resume include?",
      answer:
        "Your degree (BSW or MSW), your license and state, your settings and populations, caseload size, the methods you use, such as motivational interviewing, and outcomes in numbers.",
    },
    {
      question: "What is the difference between an LMSW and an LCSW?",
      answer:
        "In many states an LMSW is the license you can get after an MSW and the ASWB master's exam. An LCSW usually needs supervised clinical hours and the ASWB clinical exam, and lets you practice clinical work on your own. Titles and rules vary, so check your state board.",
    },
    {
      question: "How do I list field placements?",
      answer:
        "Treat each one like a job: the agency, your role, the dates, and the hours. Add 2 bullets on the clients you worked with and what you did.",
    },
  ],
  related: ["caregiver", "teacher", "hr"],
} as const satisfies RoleExample;
