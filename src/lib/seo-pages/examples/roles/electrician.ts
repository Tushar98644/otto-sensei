import type { RoleExample } from "../types";

export const electrician = {
  slug: "electrician",
  role: "Electrician",
  occupation: "47-2111.00",
  titles: ["Electrician", "Journeyman Electrician", "Commercial Electrician"],
  updated: "2026-12-10",
  card: "Jobs wired, inspections passed and downtime cut, from apprentice to journeyman.",
  description:
    "An electrician resume example with lines on commercial jobs, inspections and plant downtime in numbers, plus the NEC, PLC and safety skills posts ask for.",
  intro:
    "Most electrician resumes say the same thing: installed wiring, read blueprints, followed code. A foreman hiring for the next job wants to know what kind of work you ran, how big it was, and whether it passed inspection. This example counts the jobs, the inspections and the downtime.",
  person:
    "Tyler is made up: a licensed journeyman electrician with 10 years, from apprentice on commercial jobs to plant maintenance in Fort Worth. Names, companies and numbers are invented.",
  resume: {
    title: "Electrician resume",
    template: "classic",
    basics: {
      name: "Tyler Brandt",
      headline: "Journeyman Electrician, Commercial and Industrial",
      email: "tyler.brandt@example.com",
      phone: "+1 817 555 0147",
      location: "Fort Worth, TX",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/tyler-brandt" }],
    },
    summary:
      "Licensed journeyman electrician with 10 years in commercial construction and plant maintenance. Reads the drawings, wires to the NEC the city enforces, and keeps production lines running with fewer surprise stops.",
    experience: [
      {
        company: "Ironmoss Plastics",
        title: "Maintenance Electrician",
        location: "Fort Worth, TX",
        startDate: "Mar 2023",
        endDate: "Present",
        bullets: [
          "Cut unplanned electrical downtime on 14 molding lines from 31 hours a quarter to 12 by adding thermal scans and motor checks to the preventive maintenance plan.",
          "Rewired motor controls and replaced 22 worn starters with VFDs, lowering energy use on the cooling pumps by 18%.",
          "Traced a recurring PLC fault to a loose ground in a field panel, ending 40 nuisance trips a month on the packaging line.",
          "Trained 6 operators on lockout/tagout for electrical work, with zero recordable injuries over 3 years.",
        ],
      },
      {
        company: "Kestrelbank Electric",
        title: "Journeyman Electrician",
        location: "Fort Worth, TX",
        startDate: "Jun 2020",
        endDate: "Feb 2023",
        bullets: [
          "Ran a crew of 4 on the wiring for a 3-story, 60,000 sq ft medical office, passing every city inspection on the first visit.",
          "Bent and ran 9,000 feet of EMT and rigid conduit for a warehouse fit-out, finishing 6 days ahead of the schedule.",
        ],
      },
      {
        company: "Kestrelbank Electric",
        title: "Apprentice Electrician",
        location: "Fort Worth, TX",
        startDate: "Jan 2016",
        endDate: "May 2020",
        bullets: [
          "Logged 8,000 supervised hours across 25 retail and office jobs, from rough-in to panel terminations.",
          "Pulled and labeled 300 circuits for a school renovation, which let the crew finish trim-out 2 days early.",
        ],
      },
    ],
    education: [
      {
        school: "Calder Ridge Technical College",
        degree: "Certificate",
        field: "Electrical Technology",
        startDate: "2015",
        endDate: "2016",
      },
    ],
    skills: [
      {
        label: "Electrical",
        items: ["NEC", "Blueprint reading", "Conduit bending", "Motor controls", "VFDs", "PLC"],
      },
      {
        label: "Maintenance and safety",
        items: ["Preventive maintenance", "Thermal imaging", "Lockout/tagout", "OSHA 30"],
      },
    ],
    certifications: [
      {
        name: "Journeyman Electrician License",
        issuer: "Texas Department of Licensing and Regulation",
        date: "2020",
      },
      {
        name: "OSHA 30-Hour Construction",
        issuer: "OSHA Outreach Training Program",
        date: "2019",
      },
    ],
  },
  lines: [
    {
      weak: "Responsible for electrical maintenance at the plant.",
      strong:
        "Cut unplanned electrical downtime on 14 molding lines from 31 hours a quarter to 12 by adding thermal scans and motor checks to the preventive maintenance plan.",
    },
    {
      weak: "Installed wiring and conduit on commercial jobs.",
      strong:
        "Ran a crew of 4 on the wiring for a 3-story, 60,000 sq ft medical office, passing every city inspection on the first visit.",
    },
    {
      weak: "Helped troubleshoot PLC problems.",
      strong:
        "Traced a recurring PLC fault to a loose ground in a field panel, ending 40 nuisance trips a month on the packaging line.",
    },
  ],
  skills: [
    { label: "Code and drawings", items: ["NEC", "Blueprint reading", "Conduit bending"] },
    { label: "Controls", items: ["Motor controls", "PLC"] },
    {
      label: "Safety and upkeep",
      items: ["OSHA", "Preventive maintenance", "Root cause analysis"],
    },
  ],
  tips: [
    {
      title: "Say what kind of work you did",
      text: "Residential, commercial and industrial work ask for different skills. Name the building types, the voltages and the systems, such as fire alarm, motor controls or service upgrades.",
    },
    {
      title: "Put the license near the top",
      text: "List your license with its state and year. Most states license electricians, but some leave it to cities, so write the exact license and who issued it. If you are still an apprentice, give your hours so far.",
    },
    {
      title: "Count jobs, inspections and downtime",
      text: "Square feet wired, crew size, inspections passed on the first visit, and downtime before and after. Those are the numbers a foreman or plant manager checks.",
    },
  ],
  mistakes: [
    {
      title: "A list of tasks from the trade",
      text: "“Installed outlets, pulled wire, read blueprints” describes every electrician. Pick the jobs you are proud of and say how big they were and how they ended.",
    },
    {
      title: "Leaving out safety",
      text: "Contractors and plants care about safety records. Add your OSHA card, lockout/tagout training, and any stretch of work with no injuries.",
    },
    {
      title: "Hiding the apprenticeship",
      text: "Your apprentice years are real experience. List them as a job, with the hours you logged and the work you did, not only as a line under education.",
    },
  ],
  faq: [
    {
      question: "What should an electrician resume include?",
      answer:
        "Your license and state, the kind of work you have done, the jobs or systems you are best at, your safety training, and numbers for job size, crew size and inspections.",
    },
    {
      question: "Should I mention the NEC edition I work to?",
      answer:
        "It can help. States and cities adopt different NEC editions, often with local changes, so saying you work to the edition your area uses shows you keep up with code changes.",
    },
    {
      question: "How do I move from construction to a maintenance electrician job?",
      answer:
        "Lead with troubleshooting: motors, controls, PLCs and the faults you have fixed. Plants want people who can find a problem fast and keep a line running, so put those lines first.",
    },
  ],
  related: ["mechanical-engineer", "civil-engineer", "warehouse-worker"],
} as const satisfies RoleExample;
