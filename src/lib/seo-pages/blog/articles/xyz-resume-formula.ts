import { PLANS } from "@/config/plans";
import { SEO_PATHS, blogPath, examplePath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const xyzResumeFormula: BlogArticle = {
  slug: "xyz-resume-formula",
  title: "XYZ Resume Formula: 30 Examples by Job, Plus a Checker",
  crumb: "XYZ resume formula",
  description:
    "The XYZ resume formula, “accomplished X as measured by Y, by doing Z,” with a fill-in template and 30 examples for retail, nursing, teaching and more.",
  topic: "Resumes",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "The XYZ formula turns a duty into a result: “Accomplished [X] as measured by [Y], by doing [Z].” X is what you achieved, Y is the number or proof, and Z is how you did it. Below is a fill-in version, a shorter form, and 30 examples across six kinds of jobs.",
  top: {
    kind: "template",
    title: "The XYZ fill-in template",
    intro:
      "Fill in the brackets for one line of your resume, then read it aloud. If it runs past two lines on the page, use the short form below.",
    parts: [
      {
        label: "X: the result",
        hint: "What changed because of you",
        text: "[action verb in the past tense] [what you improved, built, fixed or delivered]",
      },
      {
        label: "Y: the measure",
        hint: "A number, or the scale if you have no number",
        text: "[how much, how many, how fast, or for whom: “for 40 customers a day,” “from 5 days to 2”]",
      },
      {
        label: "Z: how you did it",
        hint: "The skill or action the job cares about",
        text: "by [the specific thing you did, naming a tool or method from the job post if it fits]",
      },
    ],
  },
  sections: [
    {
      id: "where-it-came-from",
      title: "Where the XYZ formula came from",
      blocks: [
        {
          type: "p",
          text: "The formula is credited to Laszlo Bock, Google's former head of people operations, who shared it as advice for writing a better resume ([Inc.](https://www.inc.com/bill-murphy-jr/google-recruiters-say-these-5-resume-tips-including-x-y-z-formula-will-improve-your-odds-of-getting-hired-at-google.html)). In an interview with The New York Times, he put it as “I accomplished X, relative to Y, by doing Z” ([Government Executive](https://www.govexec.com/management/2016/03/google-just-revealed-incredibly-simple-formula-killer-resumes/126536/)).",
        },
        {
          type: "p",
          text: "It isn't a Google-only rule. It works for any job because it forces the three things a reader looks for in a line: what you did, how well, and how.",
        },
      ],
    },
    {
      id: "how-to-write-one",
      title: "How to write an XYZ line",
      blocks: [
        {
          type: "ol",
          items: [
            "**Start from a duty.** Take a plain line from your resume, such as “Handled customer complaints.”",
            "**Ask “so what?”** What got better because you did it? Fewer complaints, faster answers, a happier client. That's X.",
            "**Find the measure.** A count, a time, money, a rating, or the scale (how many people, how often). That's Y.",
            "**Name the how.** The action or skill behind it, ideally one the job post asks for. That's Z.",
            "**Reorder if it reads better.** The parts can come in any order. Many lines read best as Z first: “Cut refund requests by a third by rewriting the order confirmation emails.”",
          ],
        },
        {
          type: "note",
          text: "Every example below is made up to show the shape. Swap in your own real numbers; never invent one.",
        },
      ],
    },
    {
      id: "retail-examples",
      title: "Retail examples",
      blocks: [
        {
          type: "ul",
          items: [
            "Raised add-on sales at the register from about 15 to 25 a day by suggesting batteries and cases with every electronics purchase.",
            "Cut weekend checkout lines to under 5 minutes by cross-training 4 stockroom staff to run a second register.",
            "Reduced stock shrink in the cosmetics aisle by about $1,200 a quarter by moving high-value items into view of the counter.",
            "Finished the monthly inventory count in 2 nights instead of 3 by splitting the store into zones and assigning one scanner per zone.",
            "Earned the store's top customer survey score for 3 months running by greeting every customer within a minute of entering the department.",
          ],
        },
      ],
    },
    {
      id: "nursing-examples",
      title: "Nursing examples",
      blocks: [
        {
          type: "ul",
          items: [
            "Cut handoff time at shift change from about 40 to 25 minutes by introducing a one-page bedside handoff sheet on a 30-bed surgical unit.",
            "Reduced patient falls on the unit from 6 to 2 a quarter by leading hourly rounding and bed-alarm checks for high-risk patients.",
            "Trained 12 new graduate nurses in the first year of the unit's preceptor program by building a 6-week skills checklist with the educator.",
            "Raised discharge teaching completion before patients left from most to every patient by adding a teach-back step to the discharge checklist.",
            "Caught 3 medication errors before administration in one year by double-checking high-alert drugs against the order at the bedside.",
          ],
        },
      ],
    },
    {
      id: "teaching-examples",
      title: "Teaching examples",
      blocks: [
        {
          type: "ul",
          items: [
            "Raised the share of my 8th graders reading at grade level from about half to two-thirds in one year by running small reading groups three times a week.",
            "Cut missing homework in two algebra classes by about a third by posting weekly checklists and texting parents every Friday.",
            "Built a 10-lesson unit on climate science now used by all 4 science teachers in the department.",
            "Grew the after-school robotics club from 8 to 30 students by entering a regional competition and recruiting at lunch.",
            "Moved the department's grading to a shared online gradebook in one term by training 9 teachers in two after-school sessions.",
          ],
        },
      ],
    },
    {
      id: "customer-support-examples",
      title: "Customer support examples",
      blocks: [
        {
          type: "ul",
          items: [
            "Cut first-reply time on email tickets from 9 hours to 2 by setting up saved replies for the 20 most common questions.",
            "Reduced billing tickets by about 150 a month by writing 12 help-center articles on invoices and refunds.",
            "Kept a customer satisfaction score of 4.8 on a 5-point scale over 2,000 chats by following up on every unresolved chat within a day.",
            "Saved 8 accounts that asked to cancel in one quarter by offering a setup call and fixing their onboarding issues.",
            "Shortened new agent training from 4 weeks to 2 by recording a library of real ticket walk-throughs.",
          ],
        },
        {
          type: "p",
          text: `For a full support resume, see the [customer support resume example](${examplePath("customer-support")}).`,
        },
      ],
    },
    {
      id: "hospitality-examples",
      title: "Hospitality examples",
      blocks: [
        {
          type: "ul",
          items: [
            "Raised the hotel's online review score from 4.1 to 4.5 in a year by replying to every review and fixing the top 3 complaints with housekeeping.",
            "Cut kitchen ticket times on Friday nights from 22 to 15 minutes by reorganizing the line into prep and finish stations.",
            "Lowered weekly food waste by about $300 by switching to daily par levels and first-in, first-out labeling.",
            "Booked 14 private events in one season by building a simple events menu and following up on every inquiry the same day.",
            "Trained 10 new servers in one summer by writing a 2-page menu and wine guide and pairing each one with a senior server.",
          ],
        },
      ],
    },
    {
      id: "software-and-data-examples",
      title: "Software and data examples",
      blocks: [
        {
          type: "ul",
          items: [
            "Cut the checkout page's load time from 3.2 to 1.4 seconds by lazy-loading images and removing two unused scripts.",
            "Stopped duplicate charges during payment outages by moving retries to a queue with idempotency keys.",
            "Saved the analytics team about 6 hours a week by replacing a manual Excel report with a scheduled SQL and Looker dashboard.",
            "Reduced failed nightly data loads from several a month to none in a quarter by adding row-count checks and alerts to the pipeline.",
            "Shipped the mobile app's offline mode 2 weeks early by splitting the work into 5 small releases behind feature flags.",
          ],
        },
        {
          type: "p",
          text: `See full examples for a [software engineer](${examplePath("software-engineer")}) and a [data analyst](${examplePath("data-analyst")}).`,
        },
      ],
    },
    {
      id: "short-form",
      title: "When XYZ runs too long: the short form",
      blocks: [
        {
          type: "p",
          text: "A full XYZ line can run to three lines on the page. When it does, keep the result and the measure, and trim the how to a few words:",
        },
        {
          type: "example",
          title: "Full and short",
          context: "The same made-up line, two ways",
          text: "Full: Cut first-reply time on email tickets from 9 hours to 2 by setting up saved replies for the 20 most common questions and routing billing tickets to a separate queue. Short: Cut first-reply time from 9 hours to 2 with saved replies and ticket routing.",
          why: "The short form keeps the number and the method, which are what a reader scans for, and drops the detail you can explain in an interview.",
        },
      ],
    },
    {
      id: "xyz-vs-star-vs-car",
      title: "XYZ vs STAR vs CAR",
      blocks: [
        {
          type: "table",
          caption: "Three formulas and where each one fits",
          head: ["Formula", "Parts", "Best for"],
          rows: [
            ["XYZ", "Result, measure, how", "Resume lines"],
            ["CAR", "Challenge, action, result", "Resume lines with a problem worth naming"],
            ["STAR", "Situation, task, action, result", "Spoken interview answers"],
          ],
        },
        {
          type: "p",
          text: "They're all ways of saying the same thing: what you did and what came of it. XYZ is the tightest, which is why it suits a one-line bullet. STAR has room for context, which suits an interview answer.",
        },
      ],
    },
    {
      id: "no-number",
      title: "No number to use?",
      blocks: [
        {
          type: "p",
          text: "Not every job has a dashboard. Y can be the scale instead of a result: how many people you served, how often, how big the budget, how many sites. “Supported 30 teachers” or “for a 120-seat restaurant” both give the reader a sense of size. Estimates are fine when you mark them (“about,” “roughly”) and could explain how you got them. For more ways to find a number, see [how to quantify your resume without numbers](" +
            blogPath("quantify-resume-without-numbers") +
            ").",
        },
      ],
    },
    {
      id: "test-your-lines",
      title: "Test your lines",
      blocks: [
        {
          type: "tool",
          tool: "bulletChecker",
          text: "Paste your lines into the free resume bullet checker. It flags lines that start weak, miss a result or lean on stock phrases, so you know which ones need the XYZ treatment.",
        },
        {
          type: "p",
          text: `With a free Otto account, you also get ${PLANS.free.limits.fix} AI line fixes a month in the [resume builder](${SEO_PATHS.resumeBuilder}). For why results-first lines matter when you're not hearing back, see [not getting interviews? a 10-minute resume diagnosis](${blogPath("why-am-i-not-getting-interviews")}).`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "What is the XYZ formula for a resume?",
      answer:
        "It's a pattern for a resume line: “Accomplished [X] as measured by [Y], by doing [Z].” X is the result, Y is the number or proof, and Z is the action or skill behind it.",
    },
    {
      question: "Who created the XYZ resume formula?",
      answer:
        "It's credited to Laszlo Bock, Google's former head of people operations, who shared it as resume advice and described it in a New York Times interview as “I accomplished X, relative to Y, by doing Z.”",
    },
    {
      question: "Does every bullet need to follow XYZ?",
      answer:
        "No. Use it for your strongest lines, especially the top two or three under each job. A few short lines about scope or tools are fine around them.",
    },
    {
      question: "Can I use the XYZ formula on a CV?",
      answer:
        "Yes. The formula works the same way on a CV as on a resume; only the length and section names usually differ.",
    },
    {
      question: "What if my results were a team effort?",
      answer:
        "Say so and name your part: “Helped cut kitchen ticket times from 22 to 15 minutes by redesigning the prep station layout with the head chef.” Claiming a team's result alone is easy to spot in an interview.",
    },
  ],
  tools: ["bulletChecker", "aiResumeCheck", "jobMatch"],
  related: ["quantify-resume-without-numbers", "resume-for-ai-screening", "why-am-i-not-getting-interviews"],
};
