import { blogPath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const questionsToAskAStartupBeforeJoining: BlogArticle = {
  slug: "questions-to-ask-a-startup-before-joining",
  title: "Questions to Ask a Startup Before You Join",
  crumb: "Questions to ask a startup",
  description:
    "The questions to ask a startup before you accept: runway, funding, team, your role and the equity terms. A checklist to copy, plus red flags to watch for.",
  topic: "Startups",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "Before you join a startup, ask how long its money lasts, how it's funded, who you'll work with, what your role really is, and exactly what your equity is. Good founders expect these questions and answer them plainly. Copy the checklist below into your notes for the final interviews.",
  top: {
    kind: "checklist",
    title: "The checklist",
    intro:
      "You don't need every answer in the first call. Ask the money and role questions before the final round, and the equity questions once you have an offer.",
    items: [
      "How many months of runway do you have at today's spending?",
      "When did you last raise, how much, and from whom? When do you plan to raise next?",
      "Do you have revenue? Is it growing, and from how many customers?",
      "Why is this role open now, and what happens if the hire doesn't work out?",
      "Who will I report to, and who will I work with every day?",
      "What would success look like in my first 90 days, and in my first year?",
      "How many people have left in the last year, and why?",
      "How many options am I offered, and how many shares exist in total?",
      "What's the strike price, and when was the last 409A valuation?",
      "What's the vesting schedule and cliff, and how long can I exercise after leaving?",
      "What happens to my equity if the company is acquired?",
    ],
  },
  sections: [
    {
      id: "money",
      title: "Money: runway, funding and revenue",
      blocks: [
        {
          type: "p",
          text: "Runway is the number of months a startup has until it runs out of money. YC's Ryan Choi suggests asking about runway, burn rate (what it costs to run the company each month) and plans for future funding, and choosing a startup with enough runway to get through a downturn ([Y Combinator](https://www.ycombinator.com/blog/how-to-pick-the-right-startup-to-work-for)).",
        },
        {
          type: "ul",
          items: [
            "**“How many months of runway do you have?”** A clear number is a good sign. “We're fine” is not an answer.",
            "**“When did you last raise, and when will you raise next?”** A company that raised recently has more time; one about to raise depends on that round going well.",
            "**“Where does revenue come from?”** How many customers, and whether one customer is most of it.",
            "**“What would you cut if the next round took longer?”** You learn how the founders think about risk.",
          ],
        },
        {
          type: "p",
          text: "You can check some of this yourself. Many US startups file a public Form D with the SEC after a private round ([SEC](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/form-d)), searchable in [EDGAR](https://www.sec.gov/edgar/search/).",
        },
      ],
    },
    {
      id: "team",
      title: "Team: founders and the people you'll work with",
      blocks: [
        {
          type: "ul",
          items: [
            "**“How did the founders meet, and how do you split decisions?”**",
            "**“Why is this role open?”** New role, replacement, or a gap someone else covered until now.",
            "**“Who has left in the last year, and why?”** Some turnover is normal; a pattern isn't.",
            "**“Can I talk to someone who'd be my peer?”** A good startup says yes.",
          ],
        },
        {
          type: "p",
          text: "Ryan Choi's advice is to judge founders by the quality of their answers: look for ones that are “thoughtful and balanced,” covering the pros and the cons ([Y Combinator](https://www.ycombinator.com/blog/how-to-pick-the-right-startup-to-work-for)).",
        },
      ],
    },
    {
      id: "role",
      title: "Your role: what you'll really do",
      blocks: [
        {
          type: "ul",
          items: [
            "**“What will I work on in my first month?”** A specific answer means they've thought about the hire.",
            "**“What does success look like in 90 days and in a year?”** You'll be judged on this, so get it in words.",
            "**“What will I own, and what will I share?”** At a small company, you'll cover several jobs. Know which.",
            "**“How do priorities get set, and how often do they change?”**",
            "**“What are the hours like in a normal week, and in a launch week?”**",
          ],
        },
      ],
    },
    {
      id: "equity",
      title: "Equity: the terms to get in writing",
      blocks: [
        {
          type: "note",
          text: "This is general information, not financial, legal or tax advice. Read your own grant documents, and talk to a tax professional before you exercise anything.",
        },
        {
          type: "table",
          caption: "Equity questions and why each one matters",
          head: ["Ask", "Why it matters"],
          rows: [
            [
              "How many options, and how many shares are outstanding in total (fully diluted)?",
              "The number of options alone means nothing; you need both numbers to know what slice of the company you'd own.",
            ],
            [
              "What's the strike price, and when was the last 409A valuation?",
              "The strike price is what you'd pay per share. For US private companies, it's set at or above the fair market value from a 409A valuation.",
            ],
            [
              "What's the vesting schedule and cliff?",
              "A common schedule is four years with a one-year cliff: leave before your first anniversary and you get nothing.",
            ],
            [
              "How long can I exercise after I leave?",
              "Carta says the window is often 90 days, after which unexercised options expire. Some companies give longer.",
            ],
            [
              "Are they ISOs or nonstatutory options?",
              "The IRS taxes the two types differently, including when tax is due.",
            ],
            [
              "What happens if the company is acquired?",
              "Some grants speed up vesting on a sale (acceleration); many don't.",
            ],
            [
              "Can I early exercise?",
              "Some companies let you buy shares before they vest, which can change how they're taxed.",
            ],
          ],
        },
        {
          type: "p",
          text: "Sources: [Carta on stock options](https://carta.com/learn/equity/stock-options/), [Carta on the exercise window](https://carta.com/learn/equity/leaving-company/post-termination-exercise-period/), [IRS Topic 427](https://www.irs.gov/taxtopics/tc427).",
        },
        {
          type: "p",
          text: "Also ask how much money investors would get back first in a sale. Investors usually hold preferred shares that are paid before employees' common shares, so a sale price that sounds large can still leave little for common holders.",
        },
      ],
    },
    {
      id: "how-to-ask",
      title: "How and when to ask",
      blocks: [
        {
          type: "ol",
          items: [
            "**First calls:** ask about the role and the team. It shows interest in the work.",
            "**Before the final round:** ask about runway, funding and revenue. It's normal at this point.",
            "**After the offer:** ask every equity question, and ask for the answers in writing. This is when you have the most leverage.",
            "**Write it down.** Keep the answers with the offer, so you can compare two offers fairly.",
          ],
        },
        {
          type: "example",
          title: "Asking about runway without sounding nervous",
          context: "Made up; said in a final interview",
          text: "I'm excited about the role, and I want to come in with my eyes open. How many months of runway do you have at today's spending, and what's the plan for the next round?",
          why: "It ties the question to commitment, not doubt, and asks for a number and a plan in one go.",
        },
      ],
    },
    {
      id: "red-flags",
      title: "Red flags",
      blocks: [
        {
          type: "ul",
          items: [
            "Founders won't give a runway number, even roughly.",
            "They tell you your number of options but not the total shares, or say the strike price is “not important.”",
            "No written offer, or pressure to accept within a day.",
            "Nobody can describe what you'd work on in your first month.",
            "Several people in your role left in the last year.",
            "The answers change depending on who you ask.",
          ],
        },
        {
          type: "p",
          text: "One red flag isn't always a deal-breaker. Ask about it directly; how they answer tells you a lot.",
        },
      ],
    },
    {
      id: "next-steps",
      title: "Next steps",
      blocks: [
        {
          type: "p",
          text: `Still deciding whether a startup fits you at all? Read [startup vs big company](${blogPath("startup-vs-big-company")}). Still looking for the right one? See [how to find startup jobs](${blogPath("how-to-find-startup-jobs")}) and [how to get a job at a YC startup](${blogPath("how-to-get-a-job-at-a-yc-startup")}).`,
        },
        {
          type: "tool",
          tool: "scamCheck",
          text: "Got an offer from a startup you'd never heard of, by chat only, asking for money or bank details early? Paste the message into the free job scam checker before you reply.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is it rude to ask a startup about its runway?",
      answer:
        "No. Founders get asked this by investors all the time, and good ones expect it from candidates too. Ask it before the final round, framed as wanting to join with your eyes open.",
    },
    {
      question: "What equity questions should I ask before accepting?",
      answer:
        "How many options and how many shares exist in total, the strike price and last 409A date, the vesting schedule and cliff, how long you can exercise after leaving, whether they're ISOs or nonstatutory options, and what happens on an acquisition.",
    },
    {
      question: "How do I work out what my startup equity is worth?",
      answer:
        "Divide your options by the total fully diluted shares to see your slice, then remember it's worth something only if the company is sold or goes public at a good price. Treat it as a possible bonus, not as salary.",
    },
    {
      question: "What's a good runway for a startup I'm joining?",
      answer:
        "There's no single number. YC's advice is to look for enough runway to get through a downturn and raise the next round. Ask for the number and for the plan if the next round takes longer.",
    },
    {
      question: "Should I ask these questions in the first interview?",
      answer:
        "Ask about the role and team early. Save runway and funding for later rounds, and equity for after you have an offer, when you have the most leverage.",
    },
  ],
  tools: ["scamCheck", "jobMatch"],
  related: [
    "startup-vs-big-company",
    "how-to-get-a-job-at-a-yc-startup",
    "how-to-find-startup-jobs",
  ],
};
