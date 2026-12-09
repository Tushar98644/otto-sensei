import { PLANS } from "@/config/plans";
import { SEO_PATHS, blogPath, examplePath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const quantifyResumeWithoutNumbers: BlogArticle = {
  slug: "quantify-resume-without-numbers",
  title: "How to Quantify Your Resume When You Don't Have Numbers",
  crumb: "Quantify your resume",
  description:
    "No sales figures or KPIs? How to quantify resume bullets anyway: what to count in six jobs, honest estimates, before and after lines, and a free check.",
  topic: "Resumes",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "Every resume guide says “add numbers”, which is easy advice if you work in sales. If nobody hands you a report, the numbers are still there: how many people you served, how often, how big, how fast. Here's where to find them, and what to write when there truly isn't one.",
  top: {
    kind: "checklist",
    title: "Five kinds of numbers you already have",
    intro:
      "Go through your last job with these five questions. Write down every answer, even rough ones, before you write a single bullet.",
    items: [
      "How many: people served, tickets closed, items stocked, students taught, patients cared for, files handled.",
      "How often: per shift, per day, per week, every quarter.",
      "How big: budget, class size, team size, store size, number of locations, size of a list or database.",
      "How fast: turnaround time, time saved, deadlines met, how quickly you were trusted with more.",
      "Rank or selection: top seller of 12, chosen to train new hires, asked back for a second season.",
    ],
  },
  sections: [
    {
      id: "number-finder",
      title: "Number finder: what to count in six jobs",
      blocks: [
        {
          type: "p",
          text: "Find your job, or the closest one, and see what's usually countable. The example lines are made up, to show the shape.",
        },
        {
          type: "table",
          caption: "What you can count, by job",
          head: ["Job", "What you can count", "Example line (made up)"],
          rows: [
            [
              "Retail",
              "Customers per shift, register totals, items restocked, returns handled, team size",
              "Served about 120 customers a shift at the busiest register in the store",
            ],
            [
              "Nursing",
              "Patients per shift, unit beds, admissions, new nurses precepted",
              "Cared for 5 to 6 patients a shift on a 32-bed medical-surgical unit",
            ],
            [
              "Teaching",
              "Students, classes, grade levels, parent meetings, programs run",
              "Taught 4 sections of 9th-grade biology, about 110 students a year",
            ],
            [
              "Customer support",
              "Tickets per day, channels, response time, help articles written",
              "Closed about 40 chat and email tickets a day across 2 products",
            ],
            [
              "Hospitality",
              "Covers per night, tables, events, team trained",
              "Served 60 to 80 covers a night in a 90-seat restaurant",
            ],
            [
              "Software",
              "Users, requests, build or page time, incidents, services owned",
              "Cut the nightly build from about 40 to 15 minutes for a 20-engineer team",
            ],
          ],
        },
      ],
    },
    {
      id: "ranges-and-estimates",
      title: "Ranges and honest estimates are fine",
      blocks: [
        {
          type: "p",
          text: "You don't need a report to use a number. You need to be able to explain it. “About 40 tickets a day” is honest if that's what a normal day looked like. Ranges (“5 to 6 patients”), round numbers (“about 300 followers”) and floors (“more than 200 events”) all work.",
        },
        {
          type: "p",
          text: "**The interview test:** if someone asked “where does that number come from?”, could you answer in a sentence? “I usually had five or six patients, more on nights” passes. A number you can't explain doesn't belong on the page.",
        },
      ],
    },
    {
      id: "before-and-after",
      title: "Before and after lines",
      blocks: [
        {
          type: "note",
          text: "These lines are made up. Use them for the shape, then put in your own real numbers.",
        },
        {
          type: "example",
          title: "Retail",
          context: "Sales associate",
          text: "Before: Responsible for helping customers and keeping the store tidy. After: Helped about 120 customers a shift and reset 6 aisles every week ahead of new stock.",
          why: "“Responsible for” becomes what you did, with how many and how often.",
        },
        {
          type: "example",
          title: "Administrative assistant",
          context: "Office support",
          text: "Before: Managed calendars for executives. After: Managed calendars for 3 executives, booking about 25 meetings a week across 2 time zones.",
          why: "The task is the same; the scope makes it real.",
        },
        {
          type: "example",
          title: "Teaching",
          context: "Middle school teacher",
          text: "Before: Ran an after-school club. After: Started an after-school coding club that grew from 6 to 22 students in its first year.",
          why: "A before and after number shows growth without needing a test score.",
        },
        {
          type: "example",
          title: "Customer support",
          context: "Support specialist",
          text: "Before: Wrote help articles. After: Wrote 12 help articles on billing questions, which the team now links in replies instead of retyping answers.",
          why: "How many, plus who uses the work, stands in for a figure you don't have.",
        },
      ],
    },
    {
      id: "no-number",
      title: "When there's really no number",
      blocks: [
        {
          type: "p",
          text: "Some work doesn't count well. You can still make a line specific with one of these:",
        },
        {
          type: "ul",
          items: [
            "**Scope:** who or what it covered. “for all 4 regional offices”, “for the whole school”.",
            "**Who used it:** “a checklist every new hire now gets on day one”.",
            "**Before vs after:** “replaced a paper sign-up sheet with a shared form, so no one double-booked rooms”.",
            "**Praise or selection:** “chosen to train new staff”, “named in the quarterly customer feedback report”.",
            "**Firsts:** “the first person on the team to…”, “set up the store's first online pickup shelf”.",
          ],
        },
      ],
    },
    {
      id: "words-that-hide",
      title: "Words that hide what you did",
      blocks: [
        {
          type: "p",
          text: "A missing number is often a sign of a vague verb. These phrases describe a role, not an action, so there's nothing to count:",
        },
        {
          type: "table",
          caption: "Vague starts and what to write instead",
          head: ["Instead of", "Say what you actually did"],
          rows: [
            ["Responsible for scheduling", "Scheduled 14 part-time staff across 3 shifts"],
            ["Helped with the launch", "Wrote the launch emails and answered day-one questions"],
            ["Assisted customers", "Answered about 50 calls a day on orders and returns"],
            ["Worked on the website", "Rebuilt the contact page and fixed 30 broken links"],
            ["Involved in hiring", "Interviewed 10 candidates and ran their skills tests"],
          ],
        },
        {
          type: "p",
          text: `If the action is still hard to pin down, list what you did on a normal Tuesday, hour by hour. The answers usually have numbers in them. Tailoring for a specific job? [Tailor your resume with ChatGPT](${blogPath("tailor-resume-with-chatgpt")}) shows how to put those lines in the post's words without inventing anything.`,
        },
      ],
    },
    {
      id: "not-every-line",
      title: "Not every line needs a number",
      blocks: [
        {
          type: "p",
          text: "A resume where every bullet ends in a figure reads like a spreadsheet, and it invites the question of which ones are padded. Put numbers where they show size or results. Let other lines show a skill, a tool or a responsibility plainly. A few strong, true numbers per job beat a number in every line.",
        },
        {
          type: "p",
          text: `To see how this looks on a full page, browse the [resume examples](${SEO_PATHS.resumeExamples}), such as the [customer support](${examplePath("customer-support")}) and [administrative assistant](${examplePath("administrative-assistant")}) ones.`,
        },
      ],
    },
    {
      id: "test-your-lines",
      title: "Test three lines now",
      blocks: [
        {
          type: "tool",
          tool: "bulletChecker",
          text: "Paste three of your resume lines into the free resume bullet checker. It shows which start weak, miss a result or lean on stock phrases.",
        },
        {
          type: "p",
          text: `Want help rewriting the weak ones? A free Otto account includes ${PLANS.free.limits.fix} AI line fixes a month in the [resume builder](${SEO_PATHS.resumeBuilder}); ${PLANS.pro.name} includes ${PLANS.pro.limits.fix}. Check every suggestion against what really happened before you keep it.`,
        },
        {
          type: "p",
          text: `Then check the whole file with the free [resume checker](${SEO_PATHS.resumeChecker}) to see the text hiring software pulls from it.`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "How do I quantify my resume if my job has no numbers?",
      answer:
        "Count what you handled: people, tasks, items or requests, and how often. If nothing counts well, describe scope, who used your work, or how things changed after you did it.",
    },
    {
      question: "Can I estimate numbers on my resume?",
      answer:
        "Yes, if the estimate is honest and you can explain it. Use “about”, a range or “more than”. Don't round up past what a normal week really looked like.",
    },
    {
      question: "What if my numbers are confidential?",
      answer:
        "Describe the scale without the figure: “for the company's largest client”, “a seven-figure budget” if that's public knowledge, or a change in relative terms like “cut the wait roughly in half”.",
    },
    {
      question: "How many resume bullets should have numbers?",
      answer:
        "There's no set count. Aim for a few strong numbers in each recent job, placed where they show size or results, and let the other lines describe skills plainly.",
    },
    {
      question: "Is “responsible for” bad on a resume?",
      answer:
        "It's weak, because it names a duty, not what you did with it. Replace it with an action verb and what came of it: “Scheduled 14 staff” instead of “Responsible for scheduling”.",
    },
  ],
  tools: ["bulletChecker", "resumeChecker", "aiResumeCheck"],
  related: [
    "tailor-resume-with-chatgpt",
    "entry-level-jobs-requiring-experience",
    "can-ats-read-pdf",
  ],
};
