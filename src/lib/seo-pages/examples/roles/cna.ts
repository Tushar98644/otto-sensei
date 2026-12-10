import type { RoleExample } from "../types";

export const cna = {
  slug: "cna",
  role: "CNA",
  occupation: "31-1131.00",
  titles: ["Certified Nursing Assistant", "Nursing Assistant", "Nurse Aide"],
  updated: "2026-12-10",
  card: "Residents cared for, vitals on time and fewer falls, from nursing home to hospital floor.",
  description:
    "A CNA resume example with lines on residents per shift, vitals and falls in numbers, plus the registry, BLS and patient care skills posts ask for.",
  intro:
    "A CNA does the hands-on work that keeps patients safe and comfortable, and a good resume shows how much of it you carry. This example gives the number of residents per shift, the kind of unit, and what got better, such as falls, skin checks or call light times.",
  person:
    "Brianna is made up: a certified nursing assistant with 5 years, first in a nursing home and then on a hospital floor in Jacksonville. Names, companies and numbers are invented.",
  resume: {
    title: "CNA resume",
    template: "minimal",
    basics: {
      name: "Brianna Hughes",
      headline: "Certified Nursing Assistant (CNA)",
      email: "brianna.hughes@example.com",
      phone: "+1 904 555 0139",
      location: "Jacksonville, FL",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/brianna-hughes" }],
    },
    summary:
      "Certified nursing assistant with 5 years in long-term care and a hospital medical unit. Gives steady, respectful daily care, catches changes early, and reports them to the nurse right away.",
    experience: [
      {
        company: "Oakhaven Bend Hospital",
        title: "Nursing Assistant, Medical Unit",
        location: "Jacksonville, FL",
        startDate: "Apr 2023",
        endDate: "Present",
        bullets: [
          "Cared for 10 to 12 adult patients per 12-hour shift, taking vital signs every 4 hours and charting them in Epic within 15 minutes.",
          "Turned and checked the skin of 6 bedbound patients every 2 hours, and the unit went 14 months without a new pressure injury.",
          "Answered call lights with 2 other aides on a set zone plan, which cut average wait times from 7 minutes to 3 in patient surveys.",
          "Trained 9 new aides on bed alarms, safe lifts and intake and output charting during their first 2 weeks.",
        ],
      },
      {
        company: "Willowmere Gardens Nursing Home",
        title: "Certified Nursing Assistant",
        location: "Jacksonville, FL",
        startDate: "Jan 2021",
        endDate: "Mar 2023",
        bullets: [
          "Gave daily care to 14 long-term residents per shift, 8 of them living with dementia, from bathing and dressing to meals and transfers.",
          "Spotted weight loss in 5 residents through weekly weigh-ins and meal logs, which led the nurse to start supplements for all 5.",
        ],
      },
    ],
    education: [
      {
        school: "Silverfork Technical Institute",
        degree: "Certificate",
        field: "Nurse Aide Training Program",
        startDate: "2020",
        endDate: "2020",
      },
    ],
    skills: [
      {
        label: "Patient care",
        items: [
          "Vital signs",
          "Bathing and grooming",
          "Safe patient lifts",
          "Fall prevention",
          "Dementia care",
          "Intake and output",
        ],
      },
      { label: "Systems", items: ["Epic", "PointClickCare"] },
    ],
    certifications: [
      {
        name: "Certified Nursing Assistant (CNA)",
        issuer: "Florida Board of Nursing",
        date: "2020",
      },
      { name: "BLS Provider", issuer: "American Heart Association", date: "2025" },
    ],
  },
  lines: [
    {
      weak: "Assisted patients with daily activities.",
      strong:
        "Gave daily care to 14 long-term residents per shift, 8 of them living with dementia, from bathing and dressing to meals and transfers.",
    },
    {
      weak: "Responsible for taking vital signs.",
      strong:
        "Cared for 10 to 12 adult patients per 12-hour shift, taking vital signs every 4 hours and charting them in Epic within 15 minutes.",
    },
    {
      weak: "Hardworking and compassionate team player.",
      strong:
        "Turned and checked the skin of 6 bedbound patients every 2 hours, and the unit went 14 months without a new pressure injury.",
    },
  ],
  skills: [
    {
      label: "Daily care",
      items: ["Patient care", "ADLs", "Vital signs", "Dementia care", "Infection control"],
    },
    { label: "Safety and records", items: ["CPR", "BLS", "First aid", "EHR", "HIPAA"] },
  ],
  tips: [
    {
      title: "Give your load and your setting",
      text: "Say how many residents or patients you cared for per shift, and where: nursing home, assisted living, hospital floor or home health. Each setting runs differently, and the number shows your pace.",
    },
    {
      title: "Put the registry listing in plain sight",
      text: "Write that you are a CNA on your state's nurse aide registry, and the year. If you are moving states, check how the new state accepts an out-of-state listing.",
    },
    {
      title: "Show what you noticed",
      text: "Nurses rely on aides to catch changes first. A skin breakdown you reported early or a weight loss you flagged shows judgment, not only tasks.",
    },
  ],
  mistakes: [
    {
      title: "Only “assisted with ADLs”",
      text: "Every CNA helps with daily living. Say with what, for how many residents, and for what kind of patient, such as dementia care or after surgery.",
    },
    {
      title: "Hiding the training program",
      text: "A new CNA has a short work history, so the training program, its clinical hours and the competency exam belong on the page with the year you finished.",
    },
    {
      title: "Stock words in the summary",
      text: "“Compassionate team player” is on almost every CNA resume. Two lines about the units you worked and what you are good at say more.",
    },
  ],
  faq: [
    {
      question: "What should a CNA resume include?",
      answer:
        "Your CNA status and state registry, CPR or BLS, the settings you worked in, how many residents or patients you cared for per shift, and the charting system you used.",
    },
    {
      question: "How do I write a CNA resume with no experience?",
      answer:
        "Lead with the training program, its clinical hours and where you did them, and the date you passed the competency exam. Add any caregiving, volunteer or customer service work you have.",
    },
    {
      question: "Do I need to renew my CNA certification?",
      answer:
        "In most states you must work paid hours as a nurse aide at least once every 24 months to stay active on the registry. Some states add continuing education, so check your state's registry for its rules.",
    },
  ],
  related: ["registered-nurse", "caregiver", "medical-assistant"],
} as const satisfies RoleExample;
