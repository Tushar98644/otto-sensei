import { SEO_PATHS, blogPath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const startupVsBigCompany: BlogArticle = {
  slug: "startup-vs-big-company",
  title: "Startup vs Big Company: Which Job Is Right for You?",
  crumb: "Startup vs big company",
  description:
    "Startup or big company? Compare pay, equity, learning, risk and pace side by side, learn equity basics in plain words, and decide with six clear questions.",
  topic: "Startups",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "A big company usually trades some freedom for steadier pay, benefits and structure. A startup usually trades some security for wider scope, faster pace and equity that may or may not be worth something one day. Neither is better; the right one depends on your money, your risk and what you want to learn next.",
  top: {
    kind: "checklist",
    title: "Six questions to decide",
    intro:
      "Answer these honestly. If most of your answers lean one way, that's your direction; the table below shows why.",
    items: [
      "Could I cover my bills for several months if this job ended suddenly?",
      "Do I want to learn many things fast, or go deep on one with good mentors?",
      "Am I comfortable with unclear priorities that change month to month?",
      "Would I take less cash now for equity that might be worth nothing?",
      "Do I want a well-known name on my resume, or a story about what I built?",
      "Do I need visa sponsorship, a set schedule or benefits a small company may not offer?",
    ],
  },
  sections: [
    {
      id: "side-by-side",
      title: "Startup vs big company, side by side",
      blocks: [
        {
          type: "table",
          caption: "How the two usually compare (every company is different)",
          head: ["", "Startup", "Big company"],
          rows: [
            [
              "Cash pay",
              "Often lower at early stages; closer to market as the company grows",
              "Usually steady, with set pay bands and regular raises",
            ],
            [
              "Equity",
              "Stock options are common; worth something only if the company is sold or goes public",
              "Often shares (RSUs) in a public company that you can sell once they vest",
            ],
            [
              "Benefits",
              "Vary widely; may be basic at the earliest stages",
              "Usually fuller, with set policies",
            ],
            [
              "Scope",
              "Wide: you'll do parts of several jobs",
              "Narrower and deeper, with a clear job description",
            ],
            ["Learning", "Fast and self-taught, by doing", "Structured, with training and mentors"],
            ["Pace", "Fast; plans change often", "Slower; more process and sign-offs"],
            [
              "Risk",
              "The company may run out of money or change direction",
              "Layoffs happen too, but the company itself rarely disappears",
            ],
            [
              "Resume signal",
              "What you built and owned",
              "A known name and a clear level",
            ],
          ],
        },
        {
          type: "p",
          text: "Size isn't the only thing that matters. A great manager and team at either kind of company usually matters more than which kind it is.",
        },
      ],
    },
    {
      id: "pay-and-equity",
      title: "Pay and equity: the basics in plain words",
      blocks: [
        {
          type: "note",
          text: "This is general information, not financial or tax advice. Equity terms differ by company and country; read your own documents and talk to a tax professional before you decide.",
        },
        {
          type: "ul",
          items: [
            "**Stock options** give you the right to buy company shares later at a fixed price, the **strike price**. You pay that price to **exercise** them.",
            "**Vesting** is how you earn the options over time. A common schedule is four years with a **one-year cliff**: nothing vests until your first anniversary, then the rest vests in regular steps ([Carta](https://carta.com/learn/equity/stock-options/)).",
            "**The exercise window** is how long you have to buy vested options after you leave. Carta says it's often 90 days, and unexercised options expire after it ([Carta](https://carta.com/learn/equity/leaving-company/post-termination-exercise-period/)).",
            "**Taxes** depend on the type. In the US, the IRS separates incentive stock options (ISOs) from nonstatutory options, and you may owe tax when you get, exercise or sell them depending on the type ([IRS](https://www.irs.gov/taxtopics/tc427)).",
            "**Dilution:** when a startup raises more money, it issues new shares, so each existing share is a smaller slice of the company.",
          ],
        },
        {
          type: "p",
          text: "The honest way to compare offers: value the cash as cash, and treat startup equity as a possible bonus you can't count on. If you'd only take the startup job because of the equity, think again.",
        },
      ],
    },
    {
      id: "learning",
      title: "Learning: wide vs deep",
      blocks: [
        {
          type: "p",
          text: "At a startup, you learn by doing whatever needs doing: the engineer who also talks to customers, the marketer who sets up the analytics. You'll often work on things before you feel ready. That's fast learning, but nobody may check your work closely.",
        },
        {
          type: "p",
          text: "At a big company, you learn one area well, from people who've done it for years, with code reviews, style guides and training. It's slower, but the habits you pick up tend to travel well.",
        },
        {
          type: "p",
          text: "Early in a career, many people value the mentoring of a larger company; others want the range a startup gives. Ask yourself which gap in your skills you most want to close next.",
        },
      ],
    },
    {
      id: "risk",
      title: "Risk: what can go wrong",
      blocks: [
        {
          type: "ul",
          items: [
            "**At a startup:** the money runs out, the product changes direction, or your role disappears when priorities shift. Ask how many months of money the company has left (its runway) before you join.",
            "**At a big company:** layoffs, reorganizations and hiring freezes, often decided far from your team. Your work may be cancelled for reasons you never hear.",
          ],
        },
        {
          type: "p",
          text: `Either way, keep a few months of savings if you can, and keep your resume current. For the questions that tell you how risky a startup is, see [questions to ask a startup before you join](${blogPath("questions-to-ask-a-startup-before-joining")}).`,
        },
      ],
    },
    {
      id: "pace-and-structure",
      title: "Pace and structure",
      blocks: [
        {
          type: "p",
          text: "Startups move quickly because they have to: a decision that takes a month of meetings at a big company may take an afternoon. The cost is less clarity: priorities shift, processes are thin, and you'll often decide things yourself.",
        },
        {
          type: "p",
          text: "Big companies have more structure: clear levels, review cycles, set hours in many teams, and someone whose job is to help you grow. Some people find that calming; others find it slow.",
        },
      ],
    },
    {
      id: "who-each-fits",
      title: "Who each one tends to fit",
      blocks: [
        {
          type: "table",
          caption: "A quick verdict",
          head: ["Choose a startup if", "Choose a big company if"],
          rows: [
            [
              "You have savings and can live with uncertain cash for a while",
              "You need steady pay, full benefits or visa sponsorship",
            ],
            [
              "You learn best by doing many things at once",
              "You want deep skills and mentors in one area",
            ],
            [
              "You want to own a whole area early",
              "You want a clear level and path to the next one",
            ],
            [
              "You believe in this product and team in particular",
              "You want a known name on your resume for the next move",
            ],
          ],
        },
        {
          type: "p",
          text: "There's a middle path too: a later-stage startup with real revenue often pays closer to market and still moves fast.",
        },
      ],
    },
    {
      id: "next-steps",
      title: "Next steps",
      blocks: [
        {
          type: "p",
          text: `Leaning toward a startup? Browse the [newest startup jobs](${SEO_PATHS.startupJobs}), then read [how to find startup jobs](${blogPath("how-to-find-startup-jobs")}) and [how to get a job at a YC startup](${blogPath("how-to-get-a-job-at-a-yc-startup")}).`,
        },
        {
          type: "tool",
          tool: "jobMatch",
          text: "Whichever you choose, paste a job post and your resume into the free job match check to see which of the post's skills your resume already shows.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is it better to work at a startup or a big company?",
      answer:
        "Neither is better for everyone. A startup suits people who can handle risk and want wide scope and speed; a big company suits people who want steady pay, structure and deep skills. The specific team and manager often matter more than company size.",
    },
    {
      question: "Do startups pay less than big companies?",
      answer:
        "Often in cash at early stages, and less often at later stages. Startups usually add stock options, which are worth something only if the company is sold or goes public, so compare cash with cash.",
    },
    {
      question: "Is startup equity worth anything?",
      answer:
        "It can be, but only if the company is sold or goes public at a good price, and many startups never get there. Treat it as a possible bonus, read the vesting and exercise terms, and talk to a tax professional before you exercise.",
    },
    {
      question: "Should a new grad join a startup?",
      answer:
        "It can be a great place to learn fast, but you'll get less mentoring. If you can find a startup with experienced people on your team, you get some of both.",
    },
    {
      question: "Is a startup job riskier than a big company job?",
      answer:
        "Usually, because the company itself can run out of money. Big companies have layoffs too, though. Ask a startup about its runway and last funding round before you join.",
    },
  ],
  tools: ["jobMatch", "resumeChecker"],
  related: [
    "questions-to-ask-a-startup-before-joining",
    "how-to-find-startup-jobs",
    "how-to-get-a-job-at-a-yc-startup",
  ],
};
