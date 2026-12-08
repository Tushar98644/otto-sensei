import { emptyResume, type Resume } from "@/lib/resume/schema";

export function sampleResume(overrides: Partial<Resume> = {}): Resume {
  return {
    ...emptyResume(1_000),
    id: "resume-1",
    title: "Acme, 2nd try",
    basics: {
      name: "Maya Chen",
      headline: "Frontend engineer",
      email: "maya@example.com",
      phone: "+1 415 555 0100",
      location: "Lisbon, Portugal",
      links: [
        { id: "l1", label: "LinkedIn", url: "linkedin.com/in/mayachen" },
        { id: "l2", label: "Site", url: "javascript:alert(1)" },
      ],
    },
    summary: "I build fast, friendly web apps.\n\nI like small teams.",
    projects: [
      {
        id: "p1",
        name: "otto-resume",
        link: "https://github.com/mayachen/otto-resume",
        bullets: [{ id: "b1", text: "Parses 1,000 resumes a minute" }],
      },
      { id: "p2", name: "Draft", link: "", bullets: [{ id: "b2", text: "Secret" }], hidden: true },
    ],
    experience: [
      {
        id: "e1",
        company: "Acme",
        title: "Engineer",
        location: "Remote",
        startDate: "Jan 2022",
        endDate: "Present",
        bullets: [
          { id: "b3", text: "Cut load time by 40%" },
          { id: "b4", text: "Hidden line", hidden: true },
        ],
      },
    ],
    skills: [{ id: "s1", label: "", items: ["React", "TypeScript"] }],
    tailor: {
      baseResumeId: "base",
      jobTitle: "Engineer",
      company: "Acme",
      keywords: ["React"],
      createdAt: 1,
      coverLetter: "Dear Acme",
    },
    ...overrides,
  };
}
