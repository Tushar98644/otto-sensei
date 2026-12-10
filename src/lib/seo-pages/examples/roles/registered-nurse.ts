import type { RoleExample } from "../types";

export const registeredNurse = {
  slug: "registered-nurse",
  role: "Registered nurse",
  occupation: "29-1141.00",
  titles: ["Registered Nurse", "Staff Nurse", "Charge Nurse"],
  updated: "2026-12-10",
  card: "Safe patient care in numbers: patient loads, falls, readmissions and the unit behind them.",
  description:
    "A registered nurse resume example with lines on patient loads, falls and discharge teaching in numbers, plus the license, EHR and BLS skills posts ask for.",
  intro:
    "Most nurse resumes list the same duties: assessments, medications, charting. A hiring manager already knows what an RN does. What they look for is your unit, your patient load, your license, and what got safer or better while you were there. This example shows each of those.",
  person:
    "Grace is made up: a registered nurse with 7 years on a medical-surgical unit and a step-down unit in Omaha, now a charge nurse. Names, companies and numbers are invented.",
  resume: {
    title: "Registered nurse resume",
    template: "classic",
    basics: {
      name: "Grace Holloway",
      headline: "Registered Nurse, BSN, PCCN",
      email: "grace.holloway@example.com",
      phone: "+1 402 555 0148",
      location: "Omaha, NE",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/grace-holloway" }],
    },
    summary:
      "Registered nurse with 7 years in med-surg and step-down care at a 300-bed hospital, now charge nurse on a 32-bed unit. Known for calm shifts, clear handoffs, and patients who go home knowing their care plan.",
    experience: [
      {
        company: "Prairie Larkspur Medical Center",
        title: "Charge Nurse, Progressive Care Unit",
        location: "Omaha, NE",
        startDate: "Mar 2023",
        endDate: "Present",
        bullets: [
          "Ran 12-hour shifts for a 32-bed step-down unit, setting assignments for 9 nurses and 4 aides and keeping every patient within safe staffing ratios.",
          "Cut patient falls on the unit from 11 a year to 4 by starting hourly rounding and bed alarm checks at every shift huddle.",
          "Precepted 14 new graduate nurses through 12-week orientations, and 13 were still on the unit after their first year.",
          "Led a bedside handoff project with 2 other nurses that cut missed handoff items in chart audits from 22% to 6%.",
        ],
      },
      {
        company: "Prairie Larkspur Medical Center",
        title: "Staff Nurse, Medical-Surgical Unit",
        location: "Omaha, NE",
        startDate: "Jun 2019",
        endDate: "Feb 2023",
        bullets: [
          "Cared for 5 to 6 adult patients per shift after surgery, giving IV medications and managing wounds, drains and pain plans.",
          "Wrote a 1-page discharge sheet for heart failure patients with the unit educator, which helped drop 30-day readmissions from 19% to 13%.",
        ],
      },
      {
        company: "Bluestem Ridge Care Center",
        title: "Nurse Extern",
        location: "Council Bluffs, IA",
        startDate: "May 2018",
        endDate: "May 2019",
        bullets: [
          "Took vital signs and helped with daily care for 20 long-term residents per shift, flagging 3 early signs of sepsis to the charge nurse.",
          "Sorted the supply rooms on 2 halls with a par list, which cut weekend runs to central supply from about 8 to 2.",
        ],
      },
    ],
    education: [
      {
        school: "Cottonwood Plains College of Nursing",
        degree: "BSN",
        field: "Nursing",
        startDate: "2015",
        endDate: "2019",
      },
    ],
    skills: [
      {
        label: "Clinical",
        items: [
          "Patient assessment",
          "Medication administration",
          "IV therapy",
          "Wound care",
          "Telemetry",
          "Patient education",
        ],
      },
      { label: "Systems", items: ["Epic", "Pyxis", "Microsoft Office"] },
      { label: "Leadership", items: ["Charge nurse", "Precepting", "Staffing"] },
    ],
    certifications: [
      {
        name: "Registered Nurse (RN), multistate license",
        issuer: "Nebraska Board of Nursing",
        date: "2019",
      },
      {
        name: "Progressive Care Certified Nurse (PCCN)",
        issuer: "AACN Certification Corporation",
        date: "2022",
      },
      { name: "BLS and ACLS Provider", issuer: "American Heart Association", date: "2025" },
    ],
  },
  lines: [
    {
      weak: "Responsible for patient care on a busy unit.",
      strong:
        "Cared for 5 to 6 adult patients per shift after surgery, giving IV medications and managing wounds, drains and pain plans.",
    },
    {
      weak: "Helped reduce falls on the unit.",
      strong:
        "Cut patient falls on the unit from 11 a year to 4 by starting hourly rounding and bed alarm checks at every shift huddle.",
    },
    {
      weak: "Trained new nurses.",
      strong:
        "Precepted 14 new graduate nurses through 12-week orientations, and 13 were still on the unit after their first year.",
    },
  ],
  skills: [
    {
      label: "Clinical care",
      items: [
        "Patient care",
        "Medication administration",
        "IV therapy",
        "Wound care",
        "Vital signs",
      ],
    },
    { label: "Records and safety", items: ["Epic", "Cerner", "EHR", "HIPAA", "Infection control"] },
    { label: "Licenses", items: ["RN", "BLS", "ACLS", "PALS"] },
  ],
  tips: [
    {
      title: "Name the unit and the load",
      text: "Med-surg, ICU, step-down, ER or labor and delivery, the bed count, and how many patients you took per shift. A nurse manager reads those first to see if you fit their floor.",
    },
    {
      title: "Put your license near the top",
      text: "List the RN license with its state, and say if it is a multistate compact license. Add BLS, ACLS or PALS with the year, and any specialty certification such as PCCN or CCRN.",
    },
    {
      title: "Show quality work, not only tasks",
      text: "Falls, pressure injuries, readmissions, handoff audits and patient survey scores are how a unit measures care. If a project you were part of moved one, give the before and after.",
    },
  ],
  mistakes: [
    {
      title: "A list of every skill from nursing school",
      text: "Taking vital signs and charting are expected of every RN. Keep the skills that match the unit you want, such as telemetry, chest tubes or wound vacs.",
    },
    {
      title: "Leaving out charge and precepting work",
      text: "Taking charge, precepting students and sitting on a unit council are leadership. They count when you apply for charge nurse or a specialty unit, so give them a line each.",
    },
    {
      title: "Patient details on the page",
      text: "Never name a patient or give details that could identify one. Speak about groups and numbers, such as patients per shift or readmission rates.",
    },
  ],
  faq: [
    {
      question: "What should a registered nurse resume include?",
      answer:
        "Your RN license and state, your degree (ADN or BSN), the units and specialties you worked in, your patient load, your EHR system, and certifications such as BLS and ACLS.",
    },
    {
      question: "How should a new graduate nurse write a resume?",
      answer:
        "Lead with your degree, your NCLEX-RN result or test date, and your clinical rotations with the unit and hours. Add any work as a nurse aide, extern or tech, since it shows you already know a hospital floor.",
    },
    {
      question: "Should I list a compact (multistate) license?",
      answer:
        "Yes. Write the state that issued it and note that it is multistate. Travel and telehealth jobs often ask for it. Check the Nurse Licensure Compact rules if you move, since your home state decides which license you hold.",
    },
  ],
  related: ["cna", "medical-assistant", "pharmacy-technician"],
} as const satisfies RoleExample;
