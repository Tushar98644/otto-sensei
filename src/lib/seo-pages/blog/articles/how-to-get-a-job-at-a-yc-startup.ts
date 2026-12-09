import { PLANS } from "@/config/plans";
import { SEO_PATHS, blogPath, startupFacetPath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const howToGetAJobAtAYcStartup: BlogArticle = {
  slug: "how-to-get-a-job-at-a-yc-startup",
  title: "How to Get a Job at a YC Startup",
  crumb: "Job at a YC startup",
  description:
    "How Y Combinator startups hire, how to use YC's Work at a Startup, what founders look for in early hires, and a short outreach note to send a YC founder.",
  topic: "Startups",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "Most YC startups are small, and the founders do the hiring themselves. The surest routes in are YC's own job board, Work at a Startup, where founders can find you, and a short, specific note to a founder about their product. Show that you've built or done the thing they need, and that you'd be easy to work with.",
  top: {
    kind: "template",
    title: "A note to a YC founder",
    intro:
      "Use the product first, then send this by email or LinkedIn. Keep it under about 100 words.",
    parts: [
      {
        label: "Hook",
        hint: "Show you know their product",
        text: "Hi [first name], I've been [using / testing / reading about] [product] for [how long or what for], and [one specific thing you noticed: a feature you liked, a problem it solves, a rough edge you'd fix].",
      },
      {
        label: "Proof",
        hint: "One fact that says you can help",
        text: "I'm a [your role] who [the most relevant thing you've built, shipped, sold or fixed, with a number if you have one]. I saw you're hiring a [role] [on Work at a Startup / on your careers page].",
      },
      {
        label: "Ask",
        hint: "Small and easy to say yes to",
        text: "Would you be open to a 15-minute call this week or next? Here's [a link to your work, portfolio or GitHub]. Thanks, [your name]",
      },
    ],
  },
  sections: [
    {
      id: "how-yc-startups-hire",
      title: "How YC startups hire",
      blocks: [
        {
          type: "p",
          text: "At a company of a few people, there's no recruiting team. The founders write the post, read the applications and run the interviews. YC's own advice to founders, from Harj Taggar, puts personal networks first: “This is the most important source by far,” and “hiring someone you've already worked with is your best option” ([Y Combinator](https://www.ycombinator.com/blog/how-to-hire-your-first-engineer)).",
        },
        {
          type: "p",
          text: "The same essay describes a short process: a screen before the onsite interviews, onsite interviews, then an offer, with speed mattering at every step. It also notes that joining as an early hire is a much bigger commitment than joining a large company, so founders spend real effort on the pitch. Expect them to sell you on the company as much as they test you.",
        },
        {
          type: "p",
          text: "What that means for you: get into the founders' line of sight, through YC's job board, a mutual contact or a direct note, and make it easy for them to say yes quickly.",
        },
      ],
    },
    {
      id: "work-at-a-startup",
      title: "Use Work at a Startup well",
      blocks: [
        {
          type: "p",
          text: "Work at a Startup is YC's job board, and it lists only YC companies. YC says you can “apply to thousands of startup jobs with a single profile” and “let YC founders contact you or browse companies privately” ([Y Combinator](https://www.ycombinator.com/jobs)). Roles cover engineering, design, product, sales, marketing, support, operations, recruiting and science, with a remote section.",
        },
        {
          type: "ol",
          items: [
            "**Write the profile for a founder skimming at night.** Lead with what you've built, sold or run, in one or two lines with numbers.",
            "**Say what you want.** Role, stage, location or remote, and whether you need visa sponsorship. Vague profiles get fewer messages.",
            "**Link to proof.** A GitHub, a portfolio, a launched product, a sales deck you wrote. Founders often click before they read.",
            "**Apply to a short list.** Read each company's site and pick the ones whose problem you'd enjoy working on for years.",
            "**Reply fast.** When a founder messages you, answer the same day if you can.",
          ],
        },
        {
          type: "p",
          text: "YC's public company directory also has a filter for companies that are hiring ([YC blog](https://www.ycombinator.com/blog/the-yc-directory)). Use it to read about a company before you apply.",
        },
      ],
    },
    {
      id: "what-founders-look-for",
      title: "What founders look for",
      blocks: [
        {
          type: "p",
          text: "YC tells founders to write down their “dream hire” criteria in two groups, with questions like “are they a good engineer?” and “would I work productively with them?”, and to weigh strengths against weaknesses rather than demand everything ([Y Combinator](https://www.ycombinator.com/blog/how-to-hire-your-first-engineer)). In practice, that tends to mean:",
        },
        {
          type: "ul",
          items: [
            "**Proof you can do the work with little direction.** Things you shipped, closed or fixed yourself, not only things your team did.",
            "**Range.** At a small company you'll do parts of three jobs. Show the edges: the engineer who talked to customers, the marketer who wrote SQL.",
            "**Real interest in their problem.** Having used the product, or worked in their industry, counts for a lot.",
            "**Easy to work with.** Clear writing, quick replies and straight answers in the interview are part of the test.",
          ],
        },
        {
          type: "note",
          text: "This list is our reading of YC's advice to founders, not a checklist any YC company publishes. Each founder hires differently.",
        },
      ],
    },
    {
      id: "outreach-that-works",
      title: "Outreach that works",
      blocks: [
        {
          type: "ol",
          items: [
            "**Use the product first,** or read their docs and launch posts. Your first line should prove it.",
            "**Find the right founder.** The CTO for engineering roles, the CEO for most others. Names are on the company's YC directory page and website.",
            "**Send the three-part note above.** One hook, one proof, one small ask.",
            "**Follow up once,** about a week later, with something new: a quick idea, a bug you found, a small piece of work.",
            "**Apply properly too.** The note doesn't replace the application; it makes sure someone reads it.",
          ],
        },
        {
          type: "example",
          title: "A filled-in note",
          context: "Made up; a designer writing to a YC founder",
          text: "Hi Sam, I've been using Tidepool to plan my team's sprints for a month, and the drag-to-reschedule view is the best I've seen; the empty state on new projects confused two of my teammates, though. I'm a product designer who redesigned onboarding at a 40-person SaaS company, which cut setup tickets by about half. I saw you're hiring a founding designer on Work at a Startup. Open to a 15-minute call next week? Portfolio: [link]. Thanks, Lee",
          why: "It shows real use, offers a small, useful observation, gives one relevant result and asks for very little.",
        },
      ],
    },
    {
      id: "hacker-news",
      title: "Don't skip Hacker News",
      blocks: [
        {
          type: "p",
          text: "Y Combinator runs Hacker News, and job ads from YC-funded startups appear there, with the rest listed on its [jobs page](https://news.ycombinator.com/jobs) ([Hacker News FAQ](https://news.ycombinator.com/newsfaq.html)). The monthly “Who is hiring?” thread also carries many YC companies, often with a founder's email in the post.",
        },
        {
          type: "p",
          text: `For other places startups post jobs, see [how to find startup jobs](${blogPath("how-to-find-startup-jobs")}).`,
        },
      ],
    },
    {
      id: "the-application",
      title: "Make the application easy to say yes to",
      blocks: [
        {
          type: "p",
          text: `Many YC companies take applications through their own job pages on hiring software; Otto lists their open roles on one page of [jobs at Y Combinator startups](${startupFacetPath("yc")}). Keep your resume short and specific to the role, with your best result at the top of each job.`,
        },
        {
          type: "tool",
          tool: "jobMatch",
          text: "Paste the job post and your resume into the free job match check to see which skills the post names and which ones your resume shows.",
        },
        {
          type: "p",
          text: `On ${PLANS.pro.name}, Otto's Chrome extension fills Greenhouse, Lever, Ashby and Workday application forms from your resume and saved answers; you check each answer and press Submit. See [pricing](/pricing). Want to check your file first? The free [resume checker](${SEO_PATHS.resumeChecker}) shows what hiring software reads from it.`,
        },
      ],
    },
    {
      id: "before-you-say-yes",
      title: "Before you say yes",
      blocks: [
        {
          type: "p",
          text: `A YC name says a company got into a selective program; it doesn't say how much money it has left or how your equity works. Ask about runway, the last round, the team and the equity terms before you accept. Our [questions to ask a startup before you join](${blogPath("questions-to-ask-a-startup-before-joining")}) covers them, and [startup vs big company](${blogPath("startup-vs-big-company")}) helps if you're weighing an offer from both.`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "How do I apply to YC startups?",
      answer:
        "Make one profile on YC's Work at a Startup, where you can apply to jobs at YC companies and let founders contact you. You can also apply on each company's own careers page and through the Hacker News hiring threads.",
    },
    {
      question: "Do YC startups hire people without startup experience?",
      answer:
        "Yes. What matters is proof you can do the work with little direction and that you'd be good to work with. Show things you built, sold or ran yourself, and why their problem interests you.",
    },
    {
      question: "Is Work at a Startup free for job seekers?",
      answer:
        "We found no fee for job seekers on YC's job pages; you sign up with a YC account and apply. Check the site itself for current terms.",
    },
    {
      question: "Should I message a YC founder directly?",
      answer:
        "Yes, briefly. Show you've used the product, give one fact that proves you can help, and ask for a short call. Then apply through the normal route too, so your application is on file.",
    },
    {
      question: "Do YC startups sponsor visas?",
      answer:
        "Some do and some don't; it depends on the company and the role. Say whether you need sponsorship in your profile and ask early in the first conversation.",
    },
  ],
  tools: ["jobMatch", "resumeChecker", "bulletChecker"],
  related: [
    "how-to-find-startup-jobs",
    "questions-to-ask-a-startup-before-joining",
    "startup-vs-big-company",
  ],
};
