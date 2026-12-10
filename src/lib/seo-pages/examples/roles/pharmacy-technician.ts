import type { RoleExample } from "../types";

export const pharmacyTechnician = {
  slug: "pharmacy-technician",
  role: "Pharmacy technician",
  occupation: "29-2052.00",
  titles: ["Pharmacy Technician", "Certified Pharmacy Technician", "Pharmacy Tech"],
  updated: "2026-12-10",
  card: "Accurate fills, clean IV rooms and shorter waits, from retail counter to hospital pharmacy.",
  description:
    "A pharmacy technician resume example with lines on prescription volume, accuracy and sterile compounding in numbers, plus the CPhT skills posts ask for.",
  intro:
    "Pharmacy work is judged on two things: speed and accuracy. A technician resume that gives both, in prescriptions a day and errors caught, reads like someone a pharmacist can trust. This example moves from a retail counter to a hospital IV room.",
  person:
    "Jordan is made up: a certified pharmacy technician with 6 years, first at a retail pharmacy and then in a hospital pharmacy in Kansas City. Names, companies and numbers are invented.",
  resume: {
    title: "Pharmacy technician resume",
    template: "minimal",
    basics: {
      name: "Jordan Pierce",
      headline: "Certified Pharmacy Technician, CPhT, CSPT",
      email: "jordan.pierce@example.com",
      phone: "+1 816 555 0127",
      location: "Kansas City, MO",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/jordan-pierce" }],
    },
    summary:
      "Certified pharmacy technician with 6 years in retail and hospital pharmacy, now compounding IV medications in a 400-bed hospital. Works fast without cutting corners, and keeps stock and records ready for any inspection.",
    experience: [
      {
        company: "Wrenfield Hollow Regional Hospital",
        title: "Pharmacy Technician II, IV Room",
        location: "Kansas City, MO",
        startDate: "Aug 2022",
        endDate: "Present",
        bullets: [
          "Compounded 90 to 120 sterile IV doses per shift under USP 797, with zero failed media fill or glove tip tests in 3 years.",
          "Took medication histories for 25 new admissions a day in the emergency department, finding an average of 2 list errors per patient for the pharmacist.",
          "Cut expired stock in 14 automated cabinets from $38,000 a year to $11,000 by setting par levels from 6 months of Pyxis usage data.",
          "Wrote 8 step-by-step guides for the IV room and trained 5 new technicians to work it alone within 6 weeks.",
        ],
      },
      {
        company: "Brickline Corner Pharmacy",
        title: "Pharmacy Technician",
        location: "Independence, MO",
        startDate: "May 2020",
        endDate: "Jul 2022",
        bullets: [
          "Entered and filled 250 to 300 prescriptions a day with 2 pharmacists, catching wrong doses and duplicate orders before final check.",
          "Called insurers and doctors on 40 prior authorization requests a week, cutting the queue of waiting patients from 5 days to 2.",
        ],
      },
    ],
    education: [
      {
        school: "Ridgeview Prairie Community College",
        degree: "Certificate",
        field: "Pharmacy Technology",
        startDate: "2019",
        endDate: "2020",
      },
    ],
    skills: [
      {
        label: "Pharmacy",
        items: [
          "Sterile compounding (USP 797)",
          "Prescription entry",
          "Medication histories",
          "Inventory control",
          "Prior authorizations",
        ],
      },
      { label: "Systems", items: ["Epic Willow", "Pyxis", "PioneerRx"] },
    ],
    certifications: [
      {
        name: "Certified Pharmacy Technician (CPhT)",
        issuer: "Pharmacy Technician Certification Board",
        date: "2020",
      },
      {
        name: "Compounded Sterile Preparation Technician (CSPT)",
        issuer: "Pharmacy Technician Certification Board",
        date: "2024",
      },
      {
        name: "Pharmacy Technician Registration",
        issuer: "Missouri Board of Pharmacy",
        date: "2020",
      },
    ],
  },
  lines: [
    {
      weak: "Filled prescriptions in a busy pharmacy.",
      strong:
        "Entered and filled 250 to 300 prescriptions a day with 2 pharmacists, catching wrong doses and duplicate orders before final check.",
    },
    {
      weak: "Responsible for IV compounding.",
      strong:
        "Compounded 90 to 120 sterile IV doses per shift under USP 797, with zero failed media fill or glove tip tests in 3 years.",
    },
    {
      weak: "Helped manage pharmacy inventory.",
      strong:
        "Cut expired stock in 14 automated cabinets from $38,000 a year to $11,000 by setting par levels from 6 months of Pyxis usage data.",
    },
  ],
  skills: [
    {
      label: "Pharmacy work",
      items: [
        "Sterile compounding",
        "Medication reconciliation",
        "Medical terminology",
        "Data entry",
      ],
    },
    { label: "Records and privacy", items: ["EHR", "Epic", "HIPAA", "Customer service"] },
    { label: "Certifications", items: ["CPhT"] },
  ],
  tips: [
    {
      title: "Give volume and accuracy together",
      text: "Prescriptions a day or IV doses a shift show speed. Errors caught, clean audits or passed sterile tests show care. A pharmacy manager wants both on the page.",
    },
    {
      title: "Write out your certification and registration",
      text: "List CPhT from PTCB or ExCPT from NHA, plus your state license or registration with its state and year. Rules differ by state, so check your board of pharmacy.",
    },
    {
      title: "Name the setting and the systems",
      text: "Retail, hospital, long-term care or mail order, and the software and cabinets you used. Moving from retail to a hospital is easier when the reader sees the overlap.",
    },
  ],
  mistakes: [
    {
      title: "Only “counted and filled prescriptions”",
      text: "That is the job title in a sentence. Add how many, with how many pharmacists, and what you caught before the final check.",
    },
    {
      title: "Leaving out sterile or hazardous drug work",
      text: "IV room, chemo or other sterile compounding is a separate skill that hospitals hire for. If you have done it, name the standard (USP 797 or 800) and how long.",
    },
    {
      title: "Burying the insurance work",
      text: "Prior authorizations, rejected claims and calls to insurers take up much of a retail technician's day. Give them a line with a number.",
    },
  ],
  faq: [
    {
      question: "What should a pharmacy technician resume include?",
      answer:
        "Your certification (CPhT or ExCPT), your state license or registration, the pharmacy setting, prescription or dose volume, accuracy, and the pharmacy systems you used.",
    },
    {
      question: "Do I need to be certified to work as a pharmacy technician?",
      answer:
        "It depends on the state. Many states require registration or a license, and some also require national certification. Many hospitals ask for CPhT even when the state does not, so check your state board of pharmacy.",
    },
    {
      question: "How do I move from retail to a hospital pharmacy?",
      answer:
        "Show the overlap: volume, accuracy, inventory and insurance work. Add any sterile compounding training, a CSPT or an IV course, since hospital pharmacies hire for it.",
    },
  ],
  related: ["registered-nurse", "medical-assistant", "cna"],
} as const satisfies RoleExample;
