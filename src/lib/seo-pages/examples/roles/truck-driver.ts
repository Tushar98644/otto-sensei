import type { RoleExample } from "../types";

export const truckDriver = {
  slug: "truck-driver",
  role: "Truck driver",
  occupation: "53-3032.00",
  titles: ["CDL Driver", "Truck Driver", "Class A CDL Driver"],
  updated: "2026-12-10",
  card: "Miles, on-time rate and a clean safety record, from local delivery to Class A regional.",
  description:
    "A truck driver resume example with lines on miles, on-time delivery and safety, plus the CDL, endorsements and DOT rules that trucking posts ask for.",
  intro:
    "Carriers hire drivers on a few facts: license class and endorsements, years and miles, freight and routes, and a clean record. A truck driver resume that gives those facts up front saves a recruiter a phone call. This example moves from local Class B delivery to Class A regional dry van.",
  person:
    "Curtis is made up: a Class A CDL driver with 8 years in local delivery and regional freight, based in Toledo. Names, companies and numbers are invented.",
  resume: {
    title: "Truck driver resume",
    template: "minimal",
    basics: {
      name: "Curtis Dalton",
      headline: "Class A CDL Driver, Hazmat and Tanker Endorsed",
      email: "curtis.dalton@example.com",
      phone: "+1 419 555 0196",
      location: "Toledo, OH",
    },
    summary:
      "Class A CDL driver with 8 years and 650,000 miles in local delivery and regional dry van freight. Plans each trip around hours-of-service limits, inspects every load, and keeps a clean record.",
    experience: [
      {
        company: "Ironbark Freight Lines",
        title: "Class A CDL Driver, Regional",
        location: "Toledo, OH",
        startDate: "Mar 2022",
        endDate: "Present",
        bullets: [
          "Drive 2,300 to 2,600 miles a week on regional dry van routes across 5 Midwest states, home every weekend.",
          "Delivered 98.6% of loads on time over 2 years by planning fuel and rest stops around hours-of-service limits before each trip.",
          "Logged 560,000 miles with no accidents or moving violations, doing a full pre-trip and post-trip inspection every day.",
          "Raised fuel economy from 6.9 to 7.6 miles per gallon by cutting idle time and using cruise control on open highway.",
        ],
      },
      {
        company: "Kettle Ridge Transport",
        title: "Local Delivery Driver, Class B",
        location: "Toledo, OH",
        startDate: "Jun 2018",
        endDate: "Feb 2022",
        bullets: [
          "Made 12 to 18 stops a day in a Class B straight truck, delivering appliances and furniture with damage claims under 0.5% of orders.",
          "Trained 4 new drivers on liftgate safety and delivery paperwork, and none had a damage claim in their first month.",
        ],
      },
    ],
    education: [
      {
        school: "Black Swamp Driving Institute",
        degree: "Certificate",
        field: "Class A CDL Training",
        startDate: "2022",
        endDate: "2022",
      },
    ],
    skills: [
      {
        label: "Driving",
        items: [
          "Defensive driving",
          "Pre-trip inspections",
          "Trip planning",
          "Backing and docking",
        ],
      },
      {
        label: "Compliance",
        items: ["DOT regulations", "Hours of service", "Electronic logging devices", "Hazmat"],
      },
      { label: "Freight", items: ["Dry van", "Tanker", "Liftgate delivery"] },
    ],
    certifications: [
      {
        name: "Commercial Driver's License, Class A, with H and N endorsements",
        issuer: "Ohio Bureau of Motor Vehicles",
        date: "2022",
      },
      {
        name: "DOT Medical Examiner's Certificate",
        issuer: "FMCSA National Registry medical examiner",
        date: "2026",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for delivering freight on time.",
      strong:
        "Delivered 98.6% of loads on time over 2 years by planning fuel and rest stops around hours-of-service limits before each trip.",
    },
    {
      weak: "Was in charge of fuel and route planning.",
      strong:
        "Raised fuel economy from 6.9 to 7.6 miles per gallon by cutting idle time and using cruise control on open highway.",
    },
    {
      weak: "Handled local deliveries.",
      strong:
        "Made 12 to 18 stops a day in a Class B straight truck, delivering appliances and furniture with damage claims under 0.5% of orders.",
    },
  ],
  skills: [
    { label: "License", items: ["CDL", "Hazmat"] },
    { label: "Driving and safety", items: ["Defensive driving", "DOT regulations", "First aid"] },
    { label: "Freight", items: ["Logistics", "Shipping and receiving"] },
  ],
  tips: [
    {
      title: "Put the license and endorsements at the top",
      text: "Class, endorsements such as H, N, T or X, and any restrictions. Recruiters filter on these first, so put them in your headline as well as the license section.",
    },
    {
      title: "Give your miles and your safety record",
      text: "Miles driven, years without an accident, on-time rate, clean roadside inspections. Carriers check your driving record anyway, so let the resume tell it first.",
    },
    {
      title: "Say the freight and the routes",
      text: "Dry van, reefer, flatbed or tanker; local, regional or over the road. Match the post, since a regional reefer job wants to see regional reefer work.",
    },
  ],
  mistakes: [
    {
      title: "“Safe and reliable driver”",
      text: "Every driver writes it. Miles without an accident and an on-time rate prove it.",
    },
    {
      title: "Gaps with no word about them",
      text: "Carriers look closely at gaps between driving jobs. A short line, such as training, family leave or a local non-driving job, answers the question.",
    },
    {
      title: "Listing an expired medical card",
      text: "A DOT medical certificate lasts up to 2 years, and some drivers get a shorter one. Keep yours current, and list the expiry date if a post asks for it.",
    },
  ],
  faq: [
    {
      question: "What should a truck driver resume include?",
      answer:
        "Your CDL class and endorsements, years and miles, freight and route types, on-time and safety record, and your DOT medical card status.",
    },
    {
      question: "What do I need to get a Class A CDL?",
      answer:
        "A commercial learner's permit, entry-level driver training from a provider on the FMCSA training registry, a DOT medical certificate, and a passed skills test. Most states license drivers from 18 for driving within the state, but driving across state lines requires you to be 21.",
    },
    {
      question: "Should I list every carrier I have driven for?",
      answer:
        "Carrier applications ask for up to 10 years of commercial driving work, so your resume should match that list. If it gets long, group short jobs under one line.",
    },
  ],
  related: ["warehouse-worker", "operations-manager", "security-guard"],
} as const satisfies RoleExample;
