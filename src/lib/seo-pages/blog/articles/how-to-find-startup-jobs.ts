import { FREE_JOB_MATCHES, PLANS } from "@/config/plans";
import { SEO_PATHS, blogPath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const howToFindStartupJobs: BlogArticle = {
  slug: "how-to-find-startup-jobs",
  title: "How to Find Startup Jobs: 7 Places Beyond LinkedIn",
  crumb: "How to find startup jobs",
  description:
    "Where startups really post jobs: their own Ashby, Greenhouse and Lever boards, YC's Work at a Startup, Hacker News, investor boards. Plus how to judge one.",
  topic: "Startups",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "Startups often post a job on their own careers page first, and many never pay to list it anywhere else. To find them, search the hiring software they use (Ashby, Greenhouse, Lever), YC's Work at a Startup, the monthly Hacker News hiring thread and investors' job boards, then filter by stage before you apply.",
  top: {
    kind: "checklist",
    title: "Seven places startups post jobs",
    intro:
      "Work down the list. The first two cover the most startups; the rest find the ones that never reach the big boards.",
    items: [
      "Their own job boards on Ashby, Greenhouse and Lever, found with a Google site: search",
      "YC's Work at a Startup, for jobs at companies Y Combinator funded",
      "The Hacker News “Who is hiring?” thread, posted on the first weekday of each month",
      "Investor job boards, where venture firms list jobs at the companies they back",
      "Startup-focused job boards such as Wellfound and Built In",
      "Funding news and SEC Form D filings, for companies that just raised money",
      "Founders and early employees themselves, with a short direct note",
    ],
  },
  sections: [
    {
      id: "their-own-job-boards",
      title: "1. Search the startups' own job boards",
      blocks: [
        {
          type: "p",
          text: "Most venture-backed startups run their careers page on hiring software, and the job pages live on that software's address. You can search those addresses directly with Google's site: operator, which “allows you to request search results from the particular domain, URL, or URL prefix specified” ([Google Search Central](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site)).",
        },
        {
          type: "table",
          caption: "Where startup job pages live, and a search to try",
          head: ["Hiring software", "Job pages live at", "Example search"],
          rows: [
            ["Ashby", "jobs.ashbyhq.com", "site:jobs.ashbyhq.com “founding engineer”"],
            [
              "Greenhouse",
              "job-boards.greenhouse.io",
              "site:job-boards.greenhouse.io “product designer” remote",
            ],
            ["Lever", "jobs.lever.co", "site:jobs.lever.co “account executive” “Series A”"],
          ],
        },
        {
          type: "p",
          text: "Add a city, “remote” or a stage word to narrow it. Results come straight from the company's own page, so they're current and you apply in the company's system, not through a copy.",
        },
        {
          type: "p",
          text: `This is also where Otto looks: it reads open jobs from employers' own career sites, lists the startup ones on its [startup jobs page](${SEO_PATHS.startupJobs}) by role, city and remote, and ranks them against your resume. A free account shows your ${FREE_JOB_MATCHES} closest matches, and ${PLANS.pro.name} shows every match. On ${PLANS.pro.name}, Otto's Chrome extension fills Greenhouse, Lever, Ashby and Workday application forms from your resume and saved answers, and you press Submit yourself. See [pricing](/pricing).`,
        },
        {
          type: "p",
          text: `To see which roles, cities and startups are hiring the most right now, read Otto's [startup hiring report](${SEO_PATHS.hiringReport}), counted every day from the same startup job boards.`,
        },
      ],
    },
    {
      id: "yc-work-at-a-startup",
      title: "2. YC's Work at a Startup",
      blocks: [
        {
          type: "p",
          text: "Y Combinator runs its own job board for the companies it funded. YC says you can “apply to thousands of startup jobs with a single profile” and “let YC founders contact you or browse companies privately” ([Y Combinator](https://www.ycombinator.com/jobs)). Roles go well beyond engineering: design, product, sales, marketing, support, operations, recruiting and science.",
        },
        {
          type: "p",
          text: "YC's public company directory also has a filter for companies that are hiring ([YC blog](https://www.ycombinator.com/blog/the-yc-directory)), which is handy for finding a company first and checking its jobs second.",
        },
        {
          type: "p",
          text: `For how YC companies hire and how to stand out, read [how to get a job at a YC startup](${blogPath("how-to-get-a-job-at-a-yc-startup")}).`,
        },
      ],
    },
    {
      id: "hacker-news-who-is-hiring",
      title: "3. The Hacker News “Who is hiring?” thread",
      blocks: [
        {
          type: "p",
          text: "On the first weekday of each month, an account called whoishiring posts an “Ask HN: Who is hiring?” thread, and companies reply with one post each ([Hacker News FAQ](https://news.ycombinator.com/newsfaq.html)). The rules ask that only people who are part of the hiring company post, not recruiting firms or job boards, and that each post state the location, with REMOTE or ONSITE.",
        },
        {
          type: "ul",
          items: [
            "Find the latest thread on the [whoishiring profile](https://news.ycombinator.com/submitted?id=whoishiring).",
            "Use your browser's find (Ctrl+F or Cmd+F) for your role and for REMOTE or your city.",
            "Many posts give an email address for a founder or engineer. Write to them directly, briefly, and mention the thread.",
            "Hacker News also shows job ads from YC-funded startups on its [jobs page](https://news.ycombinator.com/jobs).",
          ],
        },
      ],
    },
    {
      id: "investor-job-boards",
      title: "4. Investor job boards",
      blocks: [
        {
          type: "p",
          text: "Many venture firms run a job board for the companies they've invested in. Andreessen Horowitz's, for example, lists jobs across its portfolio companies ([a16z jobs](https://jobs.a16z.com/jobs)). Search “[firm name] portfolio jobs” for firms you've heard of.",
        },
        {
          type: "p",
          text: "These boards come with a built-in filter: you already know who backed the company. That makes it easier to guess its stage and how recently it raised money.",
        },
      ],
    },
    {
      id: "startup-job-boards",
      title: "5. Startup-focused job boards",
      blocks: [
        {
          type: "p",
          text: "Boards that focus on startups, such as [Wellfound](https://wellfound.com) (formerly AngelList Talent) and [Built In](https://builtin.com), gather posts from many young companies in one place. They're good for browsing a city or a role. Before applying, open the company's own careers page to check the job is still listed there.",
        },
      ],
    },
    {
      id: "follow-the-funding",
      title: "6. Follow the funding",
      blocks: [
        {
          type: "p",
          text: "A startup that just raised money often hires next, sometimes before the jobs are posted. Two ways to spot one:",
        },
        {
          type: "ul",
          items: [
            "**Funding news:** tech news sites and investor announcements name the company, the round and the investors.",
            "**SEC Form D:** many US companies file a Form D notice within 15 days of first selling shares in a private round, and the filings are public ([SEC](https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/form-d)). Search a company name in [EDGAR](https://www.sec.gov/edgar/search/) to see when it last filed. Not every raise shows up there.",
          ],
        },
        {
          type: "p",
          text: `Otto's free [hiring signals](${SEO_PATHS.hiringSignals}) page shows which companies posted openings for a role or skill in recent weeks, counted from employers' own career sites.`,
        },
      ],
    },
    {
      id: "reach-people-directly",
      title: "7. Reach founders and early employees directly",
      blocks: [
        {
          type: "p",
          text: "At a small startup, the person reading applications is often a founder. YC's Harj Taggar calls personal networks “the most important source by far” for a startup's first hires ([Y Combinator](https://www.ycombinator.com/blog/how-to-hire-your-first-engineer)). You can't fake a network, but you can join one: a short, specific note to a founder about their product puts you in it.",
        },
        {
          type: "example",
          title: "A note to a founder",
          context: "Made up; sent after using the product",
          text: "Hi Maya, I've been using Ledgerly for our bakery's invoices for two months, and the bank-sync setup was the smoothest I've tried. I'm a customer success lead with four years at a payments company, and I saw you're hiring your first support hire. Would you be open to a 15-minute call? Thanks, Jordan",
          why: "It proves real interest in the product, gives one relevant fact about the sender, and asks for something small.",
        },
      ],
    },
    {
      id: "filter-by-stage",
      title: "Filter by stage before you apply",
      blocks: [
        {
          type: "p",
          text: "“Startup” covers a three-person company and one about to go public. Decide which stage fits you, then check the stage before you spend time on an application.",
        },
        {
          type: "table",
          caption: "Startup stages in plain words",
          head: ["Stage", "What it usually looks like", "Good fit if you want"],
          rows: [
            [
              "Pre-seed and seed",
              "Founders and a small team, the product still changing, money from early investors",
              "The widest role and the most risk",
            ],
            [
              "Series A",
              "A product some customers pay for, the first real teams being built",
              "Ownership of an area, with a bit more stability",
            ],
            [
              "Series B and later",
              "Growing fast, more managers and process, larger teams",
              "Startup pace with clearer roles and pay",
            ],
          ],
        },
        {
          type: "p",
          text: "You'll find the stage in funding news, on investor job boards, in the company's own announcements, or by asking. Rounds vary a lot in size, so treat the labels as a rough guide.",
        },
      ],
    },
    {
      id: "judge-the-startup",
      title: "How to judge a startup in ten minutes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Is the product live?** Sign up or watch a demo. Is anyone using it?",
            "**Who backed it, and when?** A recent round from known investors is a better sign than a round from three years ago.",
            "**Is the team growing?** Look at the company's people on LinkedIn and how long they've stayed.",
            "**Who are the founders?** Have they worked on this problem before?",
            "**Is the job post specific?** A clear first project beats a list of every skill imaginable.",
          ],
        },
        {
          type: "p",
          text: `When you get to the interview, use our [questions to ask a startup before you join](${blogPath("questions-to-ask-a-startup-before-joining")}). Still deciding whether a startup is right for you at all? Read [startup vs big company](${blogPath("startup-vs-big-company")}).`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "Where do startups post jobs?",
      answer:
        "Mostly on their own careers page, which usually runs on hiring software such as Ashby, Greenhouse or Lever. Many also post on YC's Work at a Startup (if YC funded them), the Hacker News “Who is hiring?” thread, their investors' job boards and startup-focused boards.",
    },
    {
      question: "How do I find remote startup jobs?",
      answer:
        "Add “remote” to a site: search of jobs.ashbyhq.com, job-boards.greenhouse.io or jobs.lever.co, search the Hacker News thread for REMOTE, and browse the remote section of YC's job board. Check whether “remote” is limited to one country.",
    },
    {
      question: "Are startup jobs posted on LinkedIn?",
      answer:
        "Some are, but many early-stage startups post only on their own careers page or in founder networks. Searching their hiring software directly finds jobs that never reach LinkedIn.",
    },
    {
      question: "How can I tell what stage a startup is at?",
      answer:
        "Look for its last funding round in news coverage or the company's announcements, check who backs it on investor job boards, search SEC EDGAR for a Form D filing if it's a US company, or ask the recruiter directly.",
    },
    {
      question: "Is it OK to email a startup founder directly?",
      answer:
        "Yes, if it's short and specific. Say what you like about the product, one fact that shows you can help, and ask for something small. Short messages are easier to answer.",
    },
  ],
  tools: ["jobMatch", "resumeChecker", "scamCheck"],
  related: [
    "how-to-get-a-job-at-a-yc-startup",
    "questions-to-ask-a-startup-before-joining",
    "startup-vs-big-company",
  ],
};
