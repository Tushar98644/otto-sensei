import type { RoleExample } from "../types";

export const medicalAssistant = {
  slug: "medical-assistant",
  role: "Medical assistant",
  occupation: "31-9092.00",
  titles: ["Medical Assistant", "Clinical Medical Assistant", "Certified Medical Assistant"],
  updated: "2026-12-10",
  card: "Patients roomed, labs drawn and schedules kept, at the front desk and in the back office.",
  description:
    "A medical assistant resume example with lines on patient rooming, blood draws and scheduling in numbers, plus the EHR, EKG and CMA skills clinics ask for.",
  intro:
    "Medical assistants work both sides of a clinic: rooming patients, drawing blood and giving shots in the back, scheduling and checking insurance at the front. A strong resume says which side you know, how many patients a day, and what ran smoother because of you.",
  person:
    "Alicia is made up: a certified medical assistant with 5 years in family medicine and urgent care clinics in Tucson. Names, companies and numbers are invented.",
  resume: {
    title: "Medical assistant resume",
    template: "classic",
    basics: {
      name: "Alicia Moreno",
      headline: "Certified Medical Assistant (CMA)",
      email: "alicia.moreno@example.com",
      phone: "+1 520 555 0186",
      location: "Tucson, AZ",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/alicia-moreno" }],
    },
    summary:
      "Certified medical assistant with 5 years in family medicine and urgent care, bilingual in English and Spanish. Keeps rooms turning, charts complete, and patients clear on what comes next.",
    experience: [
      {
        company: "Saguaro Wren Family Health",
        title: "Lead Medical Assistant",
        location: "Tucson, AZ",
        startDate: "Feb 2023",
        endDate: "Present",
        bullets: [
          "Roomed 28 to 32 patients a day for 2 physicians, taking vitals, histories and medication lists in eClinicalWorks before the provider walked in.",
          "Drew blood and ran point-of-care tests for about 25 patients a day, with 2 redraws in 6 months after a recheck of tube order and labels.",
          "Set up a pre-visit checklist for annual exams that raised the share of charts with screenings up to date from 61% to 84%.",
          "Trained 6 new medical assistants on rooming, injections and EKGs using a 3-week shadow plan.",
        ],
      },
      {
        company: "Tumbleweed Crossing Urgent Care",
        title: "Medical Assistant",
        location: "Tucson, AZ",
        startDate: "Jun 2021",
        endDate: "Jan 2023",
        bullets: [
          "Ran 12-lead EKGs, strep and flu tests, and wound dressings for up to 60 walk-in patients a shift.",
          "Checked insurance for every patient at the front desk on weekends, cutting claim denials for eligibility from 9% to 3%.",
        ],
      },
    ],
    education: [
      {
        school: "Desert Ironwood Career College",
        degree: "Diploma",
        field: "Medical Assisting",
        startDate: "2020",
        endDate: "2021",
      },
    ],
    skills: [
      {
        label: "Clinical",
        items: ["Vital signs", "Phlebotomy", "Injections", "12-lead EKG", "Point-of-care testing"],
      },
      {
        label: "Front office",
        items: ["Scheduling", "Insurance checks", "ICD-10 coding", "eClinicalWorks", "Epic"],
      },
      { label: "Languages", items: ["English", "Spanish"] },
    ],
    certifications: [
      {
        name: "Certified Medical Assistant (CMA)",
        issuer: "American Association of Medical Assistants",
        date: "2021",
      },
      { name: "BLS Provider", issuer: "American Heart Association", date: "2025" },
    ],
  },
  lines: [
    {
      weak: "Took vitals and prepared patients for the doctor.",
      strong:
        "Roomed 28 to 32 patients a day for 2 physicians, taking vitals, histories and medication lists in eClinicalWorks before the provider walked in.",
    },
    {
      weak: "Responsible for insurance verification.",
      strong:
        "Checked insurance for every patient at the front desk on weekends, cutting claim denials for eligibility from 9% to 3%.",
    },
    {
      weak: "Assisted with training new staff.",
      strong:
        "Trained 6 new medical assistants on rooming, injections and EKGs using a 3-week shadow plan.",
    },
  ],
  skills: [
    {
      label: "Clinical",
      items: ["Vital signs", "Phlebotomy", "EKG", "Patient care", "Infection control"],
    },
    {
      label: "Front office",
      items: ["EHR", "Epic", "Medical billing", "ICD-10", "Medical terminology"],
    },
    { label: "Safety and privacy", items: ["HIPAA", "CPR", "BLS"] },
  ],
  tips: [
    {
      title: "Say which side of the clinic you know",
      text: "Back office, front office, or both. Clinics often hire for one side, and a mixed role is worth naming plainly in the headline or summary.",
    },
    {
      title: "Count your day",
      text: "Patients roomed, blood draws, EKGs, injections or calls a day. Volume tells a practice manager you can keep up with their schedule.",
    },
    {
      title: "List the EHR by name",
      text: "Epic, eClinicalWorks, athenahealth or another system. Learning a new EHR takes time, so a match is something hiring managers look for.",
    },
  ],
  mistakes: [
    {
      title: "Skipping the certification details",
      text: "Write the full name and the body that gave it, such as CMA (AAMA), RMA (AMT) or CCMA (NHA), with the year. Many employers ask for one even where the state does not.",
    },
    {
      title: "Clinical tasks with no setting",
      text: "Drawing blood in a busy urgent care is different from a quiet specialty office. Name the clinic type and how many patients you saw.",
    },
    {
      title: "Hiding a second language",
      text: "A medical assistant who can room patients in Spanish, Vietnamese or another language is in demand in many clinics. Put it in your summary and skills.",
    },
  ],
  faq: [
    {
      question: "What should a medical assistant resume include?",
      answer:
        "Your certification, your training program, the clinic types you worked in, patients per day, clinical skills such as blood draws and EKGs, front office skills, and your EHR.",
    },
    {
      question: "Do medical assistants need a certification?",
      answer:
        "Most states do not license medical assistants, but many employers prefer or require a certification such as CMA, RMA or CCMA. Some states limit tasks like injections or X-rays to those with set training, so check your state's rules.",
    },
    {
      question: "How do I write a medical assistant resume with no experience?",
      answer:
        "Lead with your program and its externship: the clinic, the hours, and the skills you practiced on real patients. Add any customer service or front desk work, since clinics value it.",
    },
  ],
  related: ["cna", "dental-assistant", "registered-nurse"],
} as const satisfies RoleExample;
