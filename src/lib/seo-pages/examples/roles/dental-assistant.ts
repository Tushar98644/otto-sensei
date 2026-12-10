import type { RoleExample } from "../types";

export const dentalAssistant = {
  slug: "dental-assistant",
  role: "Dental assistant",
  occupation: "31-9091.00",
  titles: ["Dental Assistant", "Registered Dental Assistant", "Certified Dental Assistant"],
  updated: "2026-12-10",
  card: "Chairside work, X-rays and sterilization that keep a dental schedule on time.",
  description:
    "A dental assistant resume example with lines on chairside work, X-rays and sterilization in numbers, plus the RDA, Dentrix and X-ray skills posts ask for.",
  intro:
    "Dentists hire assistants who make the day run: rooms turned on time, X-rays right the first time, instruments ready, patients at ease. This example shows that work in patients a day, retakes, and the minutes saved between appointments.",
  person:
    "Kayla is made up: a registered dental assistant with 5 years in a general practice and a pediatric office in Fresno. Names, companies and numbers are invented.",
  resume: {
    title: "Dental assistant resume",
    template: "classic",
    basics: {
      name: "Kayla Whitfield",
      headline: "Registered Dental Assistant (RDA)",
      email: "kayla.whitfield@example.com",
      phone: "+1 559 555 0174",
      location: "Fresno, CA",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/kayla-whitfield" }],
    },
    summary:
      "Registered dental assistant with 5 years in general and pediatric dentistry. Keeps the chair ready, the X-rays clear, and nervous patients calm, so the dentist can stay on schedule.",
    experience: [
      {
        company: "Bright Juniper Dental Group",
        title: "Registered Dental Assistant",
        location: "Fresno, CA",
        startDate: "Mar 2023",
        endDate: "Present",
        bullets: [
          "Partnered chairside with 2 dentists on 14 to 18 patients a day, from fillings and crowns to extractions and root canals.",
          "Took bitewings, periapicals and panoramic X-rays for about 20 patients a day, keeping retakes under 3% in monthly reviews.",
          "Set up a tray and room turnover routine with 3 other assistants that cut time between patients from 15 minutes to 9.",
          "Ran the sterilization area and weekly spore tests, with zero failed tests and no findings in 2 outside infection control audits.",
        ],
      },
      {
        company: "Little Quillback Pediatric Dentistry",
        title: "Dental Assistant",
        location: "Clovis, CA",
        startDate: "Jun 2021",
        endDate: "Feb 2023",
        bullets: [
          "Prepped rooms and assisted on 20 to 25 children a day, using tell-show-do steps that cut stopped visits from about 6 a week to 2.",
          "Moved 1,800 paper charts into Dentrix over 4 months, so the front desk could find any record in under a minute.",
        ],
      },
    ],
    education: [
      {
        school: "Valley Oakmont Career Institute",
        degree: "Certificate",
        field: "Dental Assisting",
        startDate: "2020",
        endDate: "2021",
      },
    ],
    skills: [
      {
        label: "Clinical",
        items: [
          "Four-handed dentistry",
          "Dental X-rays",
          "Coronal polishing",
          "Sealants",
          "Impressions",
          "Sterilization",
        ],
      },
      { label: "Software", items: ["Dentrix", "Dexis", "Microsoft Office"] },
      { label: "Languages", items: ["English", "Spanish"] },
    ],
    certifications: [
      {
        name: "Registered Dental Assistant (RDA)",
        issuer: "Dental Board of California",
        date: "2022",
      },
      { name: "BLS Provider", issuer: "American Heart Association", date: "2025" },
    ],
  },
  lines: [
    {
      weak: "Assisted the dentist with procedures.",
      strong:
        "Partnered chairside with 2 dentists on 14 to 18 patients a day, from fillings and crowns to extractions and root canals.",
    },
    {
      weak: "Responsible for taking X-rays.",
      strong:
        "Took bitewings, periapicals and panoramic X-rays for about 20 patients a day, keeping retakes under 3% in monthly reviews.",
    },
    {
      weak: "Handled sterilization of instruments.",
      strong:
        "Ran the sterilization area and weekly spore tests, with zero failed tests and no findings in 2 outside infection control audits.",
    },
  ],
  skills: [
    {
      label: "Chairside",
      items: ["Chairside assisting", "Dental radiography", "Infection control", "Patient care"],
    },
    { label: "Office", items: ["Dentrix", "HIPAA", "Customer service", "Data entry"] },
    { label: "Safety", items: ["CPR", "BLS"] },
  ],
  tips: [
    {
      title: "Put your state credential first",
      text: "Rules for dental assistants differ a lot by state. Some states register or license assistants, and most require a course or exam before you take X-rays. List what you hold with its state and year.",
    },
    {
      title: "Name the procedures you assist on",
      text: "General, pediatric, oral surgery, orthodontics or endodontics. A specialty office wants to see that you already know its trays and steps.",
    },
    {
      title: "Show you keep the day on time",
      text: "Patients a day, room turnover time and X-ray retakes are the numbers a dentist feels. Use them in your bullets.",
    },
  ],
  mistakes: [
    {
      title: "Listing duties anyone could guess",
      text: "“Cleaned rooms and passed instruments” says nothing new. Say how many patients, which procedures, and what you made faster or safer.",
    },
    {
      title: "Leaving off expanded functions",
      text: "Coronal polishing, sealants and other expanded duties are allowed only with the right state permit or training. If you have them, list them clearly, because they widen what an office can hand you.",
    },
    {
      title: "Forgetting the software",
      text: "Dentrix, Eaglesoft, Open Dental or Dexis are used daily for charts and images. A match saves an office training time, so list yours.",
    },
  ],
  faq: [
    {
      question: "What should a dental assistant resume include?",
      answer:
        "Your state credential (such as an RDA, a radiography permit or the DANB CDA), the types of practice you worked in, the procedures you assist on, X-ray and sterilization work, and your practice software.",
    },
    {
      question: "What is the difference between an RDA and a CDA?",
      answer:
        "An RDA (registered dental assistant) is a credential some states issue. The CDA (Certified Dental Assistant) is a national certification from DANB. Some states accept the CDA toward their own rules, so check your state dental board.",
    },
    {
      question: "How do I write a dental assistant resume with no experience?",
      answer:
        "Lead with your training program, its externship hours and the office you trained in, plus any radiography course and CPR card. Add customer service work, since calming patients is part of the job.",
    },
  ],
  related: ["medical-assistant", "receptionist", "registered-nurse"],
} as const satisfies RoleExample;
