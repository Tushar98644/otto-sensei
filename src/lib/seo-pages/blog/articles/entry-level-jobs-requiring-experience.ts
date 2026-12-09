import { SEO_PATHS, atsPath, blogPath, examplePath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

const SHRM_2018 =
  "https://www.shrm.org/mena/topics-tools/news/talent-acquisition/entry-level-experience-requirements-hurting-hiring";
const THRIVE_2018 =
  "https://community.thriveglobal.com/survey-61-of-entry-level-jobs-require-3-years-of-experience";
const TALEO_REQUIRED =
  "https://docs.oracle.com/en/cloud/saas/taleo-enterprise/21b/otfru/prescreening-candidates.html";

export const entryLevelJobsRequiringExperience: BlogArticle = {
  slug: "entry-level-jobs-requiring-experience",
  title: "Entry-Level Jobs That Want Experience: Apply Anyway?",
  crumb: "Entry-level jobs and experience",
  description:
    "An entry-level job asks for 2 or 3 years of experience. Learn when that's a hard rule, when to apply anyway, and how to show internships and projects.",
  topic: "Job search",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "An entry-level post that asks for two or three years of experience is common, and the number isn't always a hard rule. Here's how to tell a must-have from a wish, when to apply anyway, and how to show the experience you do have.",
  top: {
    kind: "checklist",
    title: "Apply or skip: a two-minute check",
    intro:
      "Run through this with the job post open. If most answers point to “apply”, apply, and say plainly what you have.",
    items: [
      "Is the years number under “Required” or “Minimum qualifications”, or under “Preferred” or “Nice to have”? Preferred means apply.",
      "Does the application form ask how many years you have? Answer truthfully. That one question can screen you out on its own.",
      "Is the real requirement a license, degree or work permit? Those are usually firm.",
      "Can you show most of the listed skills with a real example from a job, internship, project or class?",
      "Does it say “or equivalent experience”? Then projects, internships and part-time work can count.",
      "Is the title junior but the duties senior, like managing a team or owning a budget? That's a mislabeled role. Skip it.",
      "Is the post recent, and does the company look real? Check before you spend an hour on the form.",
    ],
  },
  sections: [
    {
      id: "short-answer",
      title: "The short answer: often, yes, apply",
      blocks: [
        {
          type: "p",
          text: "A years number in a job post is usually a stand-in for skills. If you can do most of what the post describes, the years are listed as preferred, and the form doesn't ask you to confirm them, apply. If the form asks “Do you have at least two years of experience?” and the honest answer is no, skip it or expect a fast no.",
        },
        {
          type: "p",
          text: `This isn't new. In 2018, TalentWorks studied more than 95,000 job posts and found that most full-time “entry-level” posts asked for at least three years of experience, as [SHRM reported](${SHRM_2018}). Those numbers are old, but anyone reading job boards today sees the same pattern.`,
        },
        {
          type: "p",
          text: `The same [write-up of that study](${THRIVE_2018}) quotes Alison Green of Ask a Manager, who calls job qualifications a wish list more than a set of rules: “If you think you could do the job, apply anyway.”`,
        },
      ],
    },
    {
      id: "why-they-ask",
      title: "Why entry-level jobs ask for experience",
      blocks: [
        {
          type: "ul",
          items: [
            "**The post was copied.** Many job posts start from an older one or a template, and the years line comes along with it.",
            "**It's a volume filter.** A number thins a big pile quickly. The hiring manager may happily talk to someone with one strong internship.",
            "**“Entry level” means something else.** On some job boards it means “not a manager”, not “no experience”.",
            "**They want someone who can start fast.** The years are a guess at how much training you'll need. Show that you need less, and the number matters less.",
          ],
        },
      ],
    },
    {
      id: "must-have-or-nice-to-have",
      title: "Must-have or nice-to-have? How to read the post",
      blocks: [
        {
          type: "p",
          text: "Most posts split their list, even when they don't label it. Read it the way a recruiter would:",
        },
        {
          type: "table",
          caption: "How firm is each requirement?",
          head: ["The post says", "How firm it usually is", "What to do"],
          rows: [
            [
              "Required, Minimum qualifications, Must have",
              "Firm, especially if the form asks about it",
              "Apply if you meet it, or come close with real experience",
            ],
            [
              "Preferred, Nice to have, A plus, Bonus",
              "Flexible",
              "Apply if you meet the required list",
            ],
            [
              "“2+ years or equivalent experience”",
              "Flexible on where the experience came from",
              "Count internships, projects, part-time and volunteer work",
            ],
            [
              "A license, certification or degree “required”",
              "Often firm, sometimes set by law",
              "Skip it unless you have it or it's in progress and they allow that",
            ],
            [
              "Must be authorized to work in the country",
              "Firm",
              "Answer the form's question truthfully",
            ],
          ],
        },
        {
          type: "p",
          text: `Some hiring systems make the split official. In Oracle Taleo, employers mark skills and questions as Required or Asset, and recruiters can list only the people who meet every Required one ([Oracle's docs](${TALEO_REQUIRED})). An Asset is a plus, not a gate. The [Taleo guide](${atsPath("taleo")}) has more.`,
        },
      ],
    },
    {
      id: "the-years-question",
      title: "Watch for the years question on the form",
      blocks: [
        {
          type: "p",
          text: "The post's wording is one thing. A question on the application form is another. When a form asks “How many years of experience do you have with Salesforce?” or “Do you have two or more years of experience in marketing?”, the employer may have set the system to turn down some answers automatically. Greenhouse, Workday, Taleo and others all let employers do this.",
        },
        {
          type: "p",
          text: `Answer truthfully, every time. A rejection from one honest answer costs you one job; a false answer that comes out in an interview or a background check can cost you the offer. [Why you get rejected minutes after applying](${blogPath("instant-rejection-knockout-questions")}) explains how these questions work in each system.`,
        },
      ],
    },
    {
      id: "what-counts",
      title: "What counts as experience",
      blocks: [
        {
          type: "p",
          text: "More than you might think, as long as you can describe what you did. These can all count, especially when the post says “or equivalent”:",
        },
        {
          type: "ul",
          items: [
            "**Internships and co-ops**, paid or not.",
            "**Part-time jobs**, even outside your field, for skills like customer service, scheduling or handling money.",
            "**Projects**: a capstone, a thesis, a portfolio piece, an app you built, a campaign you ran for a club.",
            "**Freelance or contract work**, including small gigs for local businesses.",
            "**Volunteering** where you did real work, like running a fundraiser or managing a group's social accounts.",
            "**Research assistant roles, lab work and teaching assistant jobs.**",
            "**Military service.**",
          ],
        },
        {
          type: "note",
          text: "When a form asks for years, count only what you could walk an interviewer through. If the question says “professional experience”, internships usually count and class projects usually don't. When you're unsure, round down.",
        },
      ],
    },
    {
      id: "show-it",
      title: "How to show it on your resume",
      blocks: [
        {
          type: "p",
          text: "List it like a job: a title, where, when, and two or three lines about what you did and what came of it. Use the job post's own words for skills you really used.",
        },
        {
          type: "example",
          title: "A class project, written as experience",
          context: "Made up, for a junior marketing role that asks for 2 years",
          text: "Marketing lead, student coffee shop (volunteer), Sept 2025 to May 2026. Planned and posted three Instagram posts a week; grew the account from about 300 to about 1,100 followers in two semesters. Ran a punch-card promotion that the shop still uses.",
          why: "It reads like a job, names the work the post asks for, and gives honest, rounded numbers the writer could explain in an interview.",
        },
        {
          type: "p",
          text: `No numbers to point to? [How to quantify your resume without numbers](${blogPath("quantify-resume-without-numbers")}) shows what to count instead. The [new grad resume example](${examplePath("new-grad")}) shows how the whole page fits together, and the free [resume bullet checker](${SEO_PATHS.bulletChecker}) flags lines that start weak or miss a result.`,
        },
      ],
    },
    {
      id: "check-one-post",
      title: "Check one post before you apply",
      blocks: [
        {
          type: "p",
          text: `Paste a post into the free [job post checker](${SEO_PATHS.jobPostChecker}) to see how the experience and skills it asks for compare with similar open jobs. If it asks for far more than the rest, that's often a sign of a copied post or a mislabeled role.`,
        },
        {
          type: "tool",
          tool: "jobMatch",
          text: "Then paste your resume and the post into the free job match check. It lists the skills the post names and which ones your resume shows, so you know what to add before you apply.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Should I apply if the job asks for 2 years and I have 1?",
      answer:
        "Usually yes, if you meet most of the other requirements and the form doesn't ask you to confirm two years. Show the year you have clearly, plus any internships or projects that cover the same skills.",
    },
    {
      question: "Does an internship count as experience?",
      answer:
        "Yes, in most cases. List it like a job with what you did and what came of it. If a form asks specifically for full-time professional experience, answer that question as written.",
    },
    {
      question: "Is it dishonest to apply without the years they ask for?",
      answer:
        "No. Applying is asking to be considered. It only becomes a problem if you claim experience you don't have, on the resume or in a form answer.",
    },
    {
      question: "What does “or equivalent experience” mean?",
      answer:
        "It means the employer will accept the skills from somewhere other than a full-time job, such as internships, projects, freelance work or study. Show where you got each skill they ask for.",
    },
    {
      question: "Why do entry-level jobs require experience at all?",
      answer:
        "Often the post was copied from an older one, the number is a quick filter for a big pile, or the team hopes for someone who needs less training. The skills behind the number matter more than the number.",
    },
  ],
  tools: ["jobMatch", "bulletChecker", "resumeChecker"],
  related: [
    "instant-rejection-knockout-questions",
    "quantify-resume-without-numbers",
    "tailor-resume-with-chatgpt",
  ],
};
