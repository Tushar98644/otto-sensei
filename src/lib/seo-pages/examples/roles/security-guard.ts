import type { RoleExample } from "../types";

export const securityGuard = {
  slug: "security-guard",
  role: "Security guard",
  occupation: "33-9032.00",
  titles: ["Security Guard", "Security Officer", "Unarmed Security Officer"],
  updated: "2026-12-10",
  card: "Patrols, cameras, calm under pressure and clear reports, from retail to a hospital campus.",
  description:
    "A security guard resume example with lines on patrols, CCTV, incidents and de-escalation in numbers, plus the license and first aid skills posts ask for.",
  intro:
    "Security resumes often say the same things: patrolled the site, watched cameras, wrote reports. A security manager wants to see how big the site was, what you caught, and how you handled people when things got tense. This example counts patrols, cameras, incidents and the reports behind them.",
  person:
    "Darnell is made up: a licensed unarmed security officer with 7 years, first at a shopping center and then on night shift at a hospital campus in Orlando. Names, companies and numbers are invented.",
  resume: {
    title: "Security guard resume",
    template: "classic",
    basics: {
      name: "Darnell Price",
      headline: "Security Officer, Class D License",
      email: "darnell.price@example.com",
      phone: "+1 407 555 0133",
      location: "Orlando, FL",
      links: [{ label: "LinkedIn", url: "linkedin.example.com/in/darnell-price" }],
    },
    summary:
      "Licensed security officer with 7 years in retail and hospital security, now leading night patrols on a 6-building campus. Keeps rounds on time, calms tense situations before they grow, and writes reports that hold up with police and clients.",
    experience: [
      {
        company: "Vantrell Protective Services",
        title: "Lead Security Officer",
        location: "Orlando, FL",
        startDate: "Jan 2022",
        endDate: "Present",
        bullets: [
          "Patrolled a 6-building hospital campus on night shift, logging 14 rounds a shift in a guard tour app with zero missed checkpoints in 2025.",
          "De-escalated about 20 upset visitors a month in the emergency department, with only 3 cases needing police help in 2 years.",
          "Watched 120 CCTV cameras and the badge access system, spotting a propped-door pattern that led to new alarms on 4 entrances.",
          "Wrote 300 incident reports with times, names and camera clips, and none came back from the client or police for missing facts.",
        ],
      },
      {
        company: "Pinewhistle Commons",
        title: "Security Guard",
        location: "Orlando, FL",
        startDate: "Jun 2019",
        endDate: "Dec 2021",
        bullets: [
          "Cut shoplifting losses at 3 anchor stores by 25% in a year by planning patrol times and camera coverage with the store managers.",
          "Answered 15 to 25 calls for help a day from shoppers and tenants, from lost children to car lockouts.",
        ],
      },
    ],
    education: [
      {
        school: "Bayhollow High School",
        degree: "Diploma",
        field: "High school",
        startDate: "2014",
        endDate: "2018",
      },
    ],
    skills: [
      {
        label: "Security",
        items: [
          "Patrol",
          "CCTV monitoring",
          "Access control",
          "De-escalation",
          "Incident reports",
          "Loss prevention",
        ],
      },
      { label: "Safety", items: ["First aid", "CPR and AED", "Emergency response"] },
    ],
    certifications: [
      {
        name: "Class D Security Officer License",
        issuer: "Florida Department of Agriculture and Consumer Services",
        date: "2019",
      },
      { name: "Adult First Aid/CPR/AED", issuer: "American Red Cross", date: "2025" },
    ],
  },
  lines: [
    {
      weak: "Responsible for patrolling the building.",
      strong:
        "Patrolled a 6-building hospital campus on night shift, logging 14 rounds a shift in a guard tour app with zero missed checkpoints in 2025.",
    },
    {
      weak: "Monitored security cameras.",
      strong:
        "Watched 120 CCTV cameras and the badge access system, spotting a propped-door pattern that led to new alarms on 4 entrances.",
    },
    {
      weak: "Dealt with difficult visitors.",
      strong:
        "De-escalated about 20 upset visitors a month in the emergency department, with only 3 cases needing police help in 2 years.",
    },
  ],
  skills: [
    {
      label: "Security",
      items: ["CCTV", "Access control", "Loss prevention", "De-escalation"],
    },
    { label: "Emergency care", items: ["First aid", "CPR"] },
    { label: "Service and reports", items: ["Customer service", "Microsoft Office"] },
  ],
  tips: [
    {
      title: "Put your license first",
      text: "Many states require a security guard license or registration, and the training hours differ by state. Write the exact license, such as Florida's Class D, with the year, and check what your state asks for.",
    },
    {
      title: "Describe the site",
      text: "A hospital, a mall, an office tower and a warehouse need different skills. Say the type and size of each site, your shift, and whether you worked alone or led a team.",
    },
    {
      title: "Count what you handled",
      text: "Rounds per shift, cameras watched, incidents a month, reports written, calls answered. Those numbers show a manager how busy your post was and how well you kept up.",
    },
  ],
  mistakes: [
    {
      title: "“Ensured the safety of the premises”",
      text: "Every guard does that. Say how: the rounds, the cameras, the doors you fixed, the incidents you stopped early.",
    },
    {
      title: "Leaving out people skills",
      text: "Most of the work is with people: visitors, shoppers, staff, sometimes angry ones. A line on de-escalation with a number is worth more than a list of duties.",
    },
    {
      title: "Old or missing certifications",
      text: "Expired first aid or CPR cards look careless. Keep them current, list the issuer and year, and add any state training you have finished.",
    },
  ],
  faq: [
    {
      question: "What should a security guard resume include?",
      answer:
        "Your state license, the sites you have guarded and your shifts, patrol and camera work, incidents you handled, report writing, and first aid or CPR training.",
    },
    {
      question: "Do I need a license to work as a security guard?",
      answer:
        "In many states, yes: you need a state license or registration, and armed posts need a separate license. Rules and training hours differ, so check with your state's licensing office.",
    },
    {
      question: "How do I move into a lead or supervisor role?",
      answer:
        "Show the lead work you already do: training new guards, writing post orders, covering shifts, working with police or clients. Give numbers for each, and say the role you want in your summary.",
    },
  ],
  related: ["warehouse-worker", "truck-driver", "customer-support"],
} as const satisfies RoleExample;
