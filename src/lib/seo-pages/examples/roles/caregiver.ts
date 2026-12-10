import type { RoleExample } from "../types";

export const caregiver = {
  slug: "caregiver",
  role: "Caregiver",
  occupation: "31-1122.00",
  titles: ["Caregiver", "Personal Care Aide", "Home Care Aide"],
  updated: "2026-12-10",
  card: "Daily care at home and in assisted living, with the trust and steady routines families look for.",
  description:
    "A caregiver resume example with lines on clients, daily care and dementia support in numbers, plus the CPR, first aid and care skills agencies ask for.",
  intro:
    "Families and agencies hire caregivers they can trust in a home. A caregiver resume earns that trust with plain facts: how many clients, for how long, what kind of care, and what you noticed and reported. This example shows home care and assisted living work.",
  person:
    "Samuel is made up: a caregiver with 6 years in home care and assisted living in Albuquerque, much of it with clients living with dementia. Names, companies and numbers are invented.",
  resume: {
    title: "Caregiver resume",
    template: "minimal",
    basics: {
      name: "Samuel Owusu",
      headline: "Caregiver, Home Care and Dementia Care",
      email: "samuel.owusu@example.com",
      phone: "+1 505 555 0161",
      location: "Albuquerque, NM",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/samuel-owusu" }],
    },
    summary:
      "Caregiver with 6 years in home care and assisted living, most of it with older adults living with dementia. Brings patience, steady routines, and clear notes that families and nurses can rely on.",
    experience: [
      {
        company: "Mesa Lantern Home Care",
        title: "Senior Caregiver",
        location: "Albuquerque, NM",
        startDate: "Jan 2022",
        endDate: "Present",
        bullets: [
          "Cared for 4 home clients a week, from bathing and meals to doctor visits, staying with 2 of them for over 3 years.",
          "Kept daily care notes in the agency app and reported 7 health changes, such as new confusion or swelling, to the nurse the same day.",
          "Built a calm evening routine for a client with late-stage dementia that cut her nighttime wandering from most nights to about 1 a week.",
          "Shadowed and coached 8 new caregivers on safe transfers and dementia care during their first 3 shifts.",
        ],
      },
      {
        company: "Turquoise Hollow Assisted Living",
        title: "Resident Care Aide",
        location: "Albuquerque, NM",
        startDate: "Mar 2020",
        endDate: "Dec 2021",
        bullets: [
          "Gave personal care to 12 residents per shift in memory care, using gait belts and 2-person lifts with zero lift injuries on the wing.",
          "Ran small group activities 3 times a week, such as music and chair exercise, which raised average attendance from 5 residents to 11.",
        ],
      },
    ],
    education: [
      {
        school: "Sandia Bluff Community College",
        degree: "Certificate",
        field: "Home Health Aide Training",
        startDate: "2020",
        endDate: "2020",
      },
    ],
    skills: [
      {
        label: "Care",
        items: [
          "Personal care",
          "Dementia care",
          "Safe transfers",
          "Meal preparation",
          "Medication reminders",
          "Companionship",
        ],
      },
      { label: "Safety", items: ["CPR", "First aid", "Fall prevention"] },
      { label: "Other", items: ["Valid driver's license", "Clean driving record"] },
    ],
    certifications: [
      {
        name: "Adult First Aid/CPR/AED",
        issuer: "American Red Cross",
        date: "2025",
      },
    ],
  },
  lines: [
    {
      weak: "Provided care for elderly clients.",
      strong:
        "Cared for 4 home clients a week, from bathing and meals to doctor visits, staying with 2 of them for over 3 years.",
    },
    {
      weak: "Responsible for watching clients' health.",
      strong:
        "Kept daily care notes in the agency app and reported 7 health changes, such as new confusion or swelling, to the nurse the same day.",
    },
    {
      weak: "Caring and reliable person with a big heart.",
      strong:
        "Built a calm evening routine for a client with late-stage dementia that cut her nighttime wandering from most nights to about 1 a week.",
    },
  ],
  skills: [
    {
      label: "Daily care",
      items: ["Patient care", "ADLs", "Dementia care", "Vital signs", "Infection control"],
    },
    { label: "Safety", items: ["CPR", "First aid", "HIPAA"] },
    { label: "People", items: ["Customer service"] },
  ],
  tips: [
    {
      title: "Say who you cared for",
      text: "Older adults, people with dementia, adults with disabilities, people after surgery or at end of life. Agencies match caregivers to clients, so name the needs you know.",
    },
    {
      title: "Show how long clients stayed with you",
      text: "Long matches with the same client show trust. If families kept you for years, say so, along with the number of clients you have now.",
    },
    {
      title: "List training and the practical things",
      text: "CPR and first aid, any home care aide or dementia training, plus a driver's license and car if the job needs rides. Some states require set training hours for home care aides, so check your state's rules.",
    },
  ],
  mistakes: [
    {
      title: "Only “provided care”",
      text: "That says nothing about what you did. Name the tasks, the number of clients, and the kind of care, such as dementia care or help after a stroke.",
    },
    {
      title: "Warm words and no facts",
      text: "“Caring and reliable” is on nearly every caregiver resume. Years with one family, notes the nurse relied on, or a routine that worked show it instead.",
    },
    {
      title: "Private client details",
      text: "Never use a client's name or anything that could identify them. Describe the care, not the person.",
    },
  ],
  faq: [
    {
      question: "What should a caregiver resume include?",
      answer:
        "The clients you cared for and their needs, the settings (home, assisted living, group home), daily care tasks, CPR and first aid, any state training, and whether you drive.",
    },
    {
      question: "How do I write a caregiver resume with no paid experience?",
      answer:
        "Caring for a parent, grandparent or neighbor counts. Write it as a role with dates and tasks, and add a CPR and first aid course, which many agencies ask for.",
    },
    {
      question: "What is the difference between a caregiver and a CNA?",
      answer:
        "A CNA has passed a state-approved training program and exam and is listed on a state registry, and often works under a nurse in a hospital or nursing home. A caregiver or personal care aide mostly helps with daily living, and training rules vary by state.",
    },
  ],
  related: ["cna", "registered-nurse", "social-worker"],
} as const satisfies RoleExample;
