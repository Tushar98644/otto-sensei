import { SEO_PATHS, atsPath, blogPath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const resumeForAiScreening: BlogArticle = {
  slug: "resume-for-ai-screening",
  title: "How to Write a Resume for AI Screening in 2026",
  crumb: "Resume for AI screening",
  description:
    "What AI resume screening really checks in Workday, Greenhouse, Ashby and others, from their docs, and how to write a resume that proves each requirement.",
  topic: "Resumes",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "AI screening in real hiring software mostly does one thing: it checks your resume against the job's requirements, one at a time, and shows a recruiter the result. So the resume that does well is the one with a clear, true line for each must-have, in the post's own words.",
  top: {
    kind: "template",
    title: "The must-have map",
    intro:
      "Fill in one block like this for each must-have in the job post, usually three to six. Any requirement without a proof line is a gap to fix or to be honest about.",
    parts: [
      {
        label: "Requirement",
        hint: "Copied from the post, word for word",
        text: "[the requirement exactly as the post words it, such as “3+ years of SQL” or “experience managing vendors”]",
      },
      {
        label: "Proof line",
        hint: "The resume line that shows it",
        text: "[action verb] [what you did with it] [for whom or at what scale], [the result], using [the post's word for the skill]",
      },
      {
        label: "Where it sits",
        hint: "So a reader finds it fast",
        text: "[job title, company and dates, or the project it belongs to]",
      },
      {
        label: "Gap",
        hint: "Only if there's no proof line",
        text: "[a real example you left out and can add, or: not yet, so learn it or skip this job]",
      },
    ],
  },
  sections: [
    {
      id: "what-ai-screening-means",
      title: "What “AI screening” means in real products",
      blocks: [
        {
          type: "p",
          text: "Articles about AI screening tend to stay vague. The software makers are more specific. Here's what their own docs say their AI does:",
        },
        {
          type: "table",
          caption: "AI screening features, from each maker's documentation",
          head: ["Product", "What the AI does", "Source"],
          rows: [
            [
              "Workday HiredScore",
              "Where the employer opts in to the newer grading, checks each listed qualification against your resume; meeting every basic one earns an A or B.",
              "[Workday](https://doc.workday.com/hiredscore/en-us/workday-hiredscore/hiredscore-release-notes/2026/august/wednesday--5th-august.html)",
            ],
            [
              "Greenhouse Talent Matching",
              "Labels each applicant from Strong match to Limited match. Greenhouse says it never advances or rejects anyone by itself.",
              "[Greenhouse](https://support.greenhouse.io/hc/en-us/articles/41396009937307-Talent-Matching)",
            ],
            [
              "Ashby AI review",
              "Marks each of the team's criteria as met, not met or undecided; recruiters can sort by the share met.",
              "[Ashby](https://docs.ashbyhq.com/ai-assisted-application-review)",
            ],
            [
              "Workable Agent",
              "Scores you against the team's requirements, with must-haves counting double. Marks a requirement Unknown when your resume doesn't say enough.",
              "[Workable](https://help.workable.com/hc/en-us/articles/38381544828695-Using-the-Workable-Agent)",
            ],
            [
              "SAP SuccessFactors",
              "Pulls skills from your resume and sorts them into exact matches and missing skills.",
              "[SAP Learning](https://learning.sap.com/courses/sap-successfactors-recruiting-recruiter-experience-academy/using-ai-in-sap-successfactors-recruiting_fe692003-a8d0-4160-81fa-687a6a82b3a8)",
            ],
            [
              "Teamtailor Co-pilot",
              "Checks you against criteria the team writes: met, not met, or a dash when there's too little to go on.",
              "[Teamtailor](https://support.teamtailor.com/en/articles/10209597-co-pilot-candidate-screening)",
            ],
          ],
        },
        {
          type: "p",
          text: "Two patterns stand out. First, most of these are features the employer chooses to turn on, so two companies on the same system can screen differently. Second, they check requirements one by one, and they mark what they can't find as missing or unknown.",
        },
      ],
    },
    {
      id: "one-line-per-requirement",
      title: "Give every must-have its own line",
      blocks: [
        {
          type: "p",
          text: "If the AI checks “experience managing vendors” as one criterion, it looks for evidence of exactly that. A resume that mentions vendors only inside a long paragraph about operations may come back as unknown. Use the must-have map above: one requirement, one proof line.",
        },
        {
          type: "example",
          title: "One requirement, one line",
          context: "Made up: a post asks for “experience managing vendors”",
          text: "Managed 6 cleaning and security vendors across 3 office sites, renegotiated 2 contracts and cut the facilities budget by $40,000 a year.",
          why: "It uses the post's own phrase (“managed vendors”), gives the scale, and ends on a result, so a person or an AI can match it to the requirement in one read.",
        },
        {
          type: "p",
          text: `For a quick pattern to write lines like this, see the [XYZ resume formula](${blogPath("xyz-resume-formula")}).`,
        },
      ],
    },
    {
      id: "exact-words",
      title: "Exact words still matter",
      blocks: [
        {
          type: "p",
          text: "AI grades sit next to plain keyword search, not instead of it. Greenhouse's keyword filter counts a word only if it matches the recruiter's search word exactly ([Greenhouse](https://support.greenhouse.io/hc/en-us/articles/27104809835291-Talent-Filtering)), and Taleo matches exact words unless the recruiter turns on Related Terms ([Oracle](https://docs.oracle.com/en/cloud/saas/taleo-enterprise/21c/otrcg/c-advancedsearchkeywords.html)).",
        },
        {
          type: "p",
          text: "So write the skill the way the post writes it. If the post says “Google Analytics 4” and you wrote “GA,” use the post's version, at least once.",
        },
      ],
    },
    {
      id: "skills-list-is-not-proof",
      title: "A skills list isn't proof",
      blocks: [
        {
          type: "p",
          text: "A block of 30 skills at the bottom of the page helps a keyword search a little and an AI grade very little. Workday's resume reader never fills in the Skills field from your resume ([Workday](https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/candidates/set-up-prospects-and-candidates/hdc1552497830785.html)), and SmartRecruiters' Winston guesses skills from your job titles ([SAP Learning](https://learning.sap.com/courses/smartrecruiters-for-sap-successfactors-academy/introducing-winston-match_f55ee6b8-e404-4ef4-87fa-056cab22f2ef)).",
        },
        {
          type: "p",
          text: "Keep a short skills section if you like, but put each important skill inside a line that shows you using it. Your job titles matter too: if your title was unusual, add the common name in brackets, such as “Customer Hero (Customer Support Specialist).”",
        },
      ],
    },
    {
      id: "no-stuffing",
      title: "No keyword stuffing, no white text",
      blocks: [
        {
          type: "p",
          text: "Hiding the job description in white text, or repeating a keyword ten times, is an old trick that backfires. Hiring software copies the text out of your file, hidden or not, so the recruiter can end up reading your hidden block as plain text. Upload your file to the free [resume checker](" +
            SEO_PATHS.resumeChecker +
            ") to see exactly what the software pulls out.",
        },
        {
          type: "p",
          text: "Stuffing also fails the AI check you're trying to pass: a criterion like “experience managing vendors” asks for evidence, and a repeated phrase isn't evidence.",
        },
      ],
    },
    {
      id: "used-ai-to-write-it",
      title: "Can recruiters tell you used AI to write it?",
      blocks: [
        {
          type: "p",
          text: "There's no reliable detector for that, and no maker above says its screening looks for it. The real risks are simpler: lines that sound like everyone else's, and claims you can't explain in an interview. If an AI tool wrote a line, check that it's true, that you can talk about it for two minutes, and that it sounds like you. For prompts that keep it honest, see [how to tailor your resume with ChatGPT](" +
            blogPath("tailor-resume-with-chatgpt") +
            ").",
        },
        {
          type: "tool",
          tool: "aiResumeCheck",
          text: "Paste your resume into the free AI resume check to see which lines read like stock AI writing, and how to make them sound like you.",
        },
      ],
    },
    {
      id: "layout",
      title: "Layout still matters",
      blocks: [
        {
          type: "p",
          text: "AI can only grade what the software could read. Greenhouse says columns, tables, and contact details in a header, footer or text box trip up its resume reader ([Greenhouse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse)), and Lever can't read images ([Lever](https://help.lever.co/s/article/Understanding-Resume-Parsing)). A single-column file with real text is the safe choice. More in [can ATS read PDF, Canva or two-column resumes](" +
            blogPath("can-ats-read-pdf") +
            ").",
        },
        {
          type: "p",
          text: `For what each hiring system documents, see our [hiring systems hub](${SEO_PATHS.ats}), starting with [Workday](${atsPath("workday")}) and [Greenhouse](${atsPath("greenhouse")}).`,
        },
      ],
    },
    {
      id: "check-it",
      title: "Check it against the job before you apply",
      blocks: [
        {
          type: "tool",
          tool: "jobMatch",
          text: "Paste the job post and your resume into the free job match check. It lists the skills the post names and which ones your resume shows, which fills in most of your must-have map for you.",
        },
        {
          type: "p",
          text: `Then read [how to get past ATS](${blogPath("how-to-get-past-ats")}) for the parts of screening that aren't AI at all, such as knockout questions on the form.`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "Does AI read resumes now?",
      answer:
        "In many systems, yes, but usually only where the employer turns it on. Workday HiredScore, Greenhouse, Ashby, Workable, SAP and Teamtailor all document AI features that compare your resume with the job's requirements and show a recruiter the result.",
    },
    {
      question: "Can AI screening reject me automatically?",
      answer:
        "The makers mostly describe AI as grading or labeling for a recruiter. Greenhouse says its Talent Matching never advances or rejects anyone by itself. Automatic rejections are documented mainly for form answers, such as knockout questions.",
    },
    {
      question: "What keywords should I use for AI screening?",
      answer:
        "The ones in the job post, for skills you really have, written the way the post writes them. Put each one in a line that shows you using it, not only in a skills list.",
    },
    {
      question: "Do I need a different resume for each job?",
      answer:
        "You need a different version of the top lines and the wording of your must-haves. Your history stays the same; which lines you lead with and which words you use should follow the post.",
    },
    {
      question: "Is it OK to use ChatGPT to write my resume?",
      answer:
        "Yes, as a draft. Check every line is true, that you can explain it in an interview, and that it doesn't read like stock AI writing. A line you can't back up hurts more than a plain one.",
    },
  ],
  tools: ["jobMatch", "resumeChecker", "aiResumeCheck"],
  related: ["tailor-resume-with-chatgpt", "how-to-get-past-ats", "xyz-resume-formula"],
};
