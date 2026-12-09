import { SEO_PATHS, blogPath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const isItAGhostJob: BlogArticle = {
  slug: "is-it-a-ghost-job",
  title: "Is It a Ghost Job? How to Tell if a Company Is Hiring",
  crumb: "Is it a ghost job?",
  description:
    "How to tell if a job posting is a ghost job: six checks to run before you apply, from the company's own careers page to recent hiring, with free tools.",
  topic: "Job search",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "A ghost job is a posting for a role the company isn't really filling, or has no near-term plan to fill. You can't prove it from the outside, but six quick checks tell you whether a post is worth your best effort or a two-minute apply.",
  top: {
    kind: "checklist",
    title: "Six signs the job is real",
    intro:
      "The more of these a post passes, the more likely someone is hiring for it now. A post that fails most of them deserves less of your time, not none.",
    items: [
      "The same job is listed on the company's own careers page.",
      "It was posted recently, and not reposted again and again over months.",
      "The company has posted other openings in the last few weeks.",
      "The post names a team, a manager, a location or a real project, not only generic duties.",
      "It asks for about the same years and skills as similar open jobs.",
      "There's a named recruiter or hiring manager you can ask.",
    ],
  },
  sections: [
    {
      id: "ghost-job-vs-scam",
      title: "Ghost job or scam? Different risks",
      blocks: [
        {
          type: "p",
          text: "Indeed describes ghost jobs as “online job postings for positions that do not exist,” and includes roles employers have no near-term plans to fill ([Indeed](https://www.indeed.com/news/releases/ghost-jobs-explained)). A ghost job wastes your time. A scam is worse: it's built to take your money or personal details.",
        },
        {
          type: "table",
          caption: "How the two differ",
          head: ["", "Ghost job", "Job scam"],
          rows: [
            ["Who posts it", "A real company", "Someone pretending to hire"],
            ["What you lose", "Time and hope", "Money, identity or bank details"],
            [
              "Typical signs",
              "Old, reposted, vague, no one replies",
              "Pay to start, chat-only interviews, checks to deposit, requests for ID early",
            ],
            ["What to do", "Apply lightly or skip", "Don't reply; report it"],
          ],
        },
        {
          type: "p",
          text: `If a message or post feels off, paste it into the free [job scam checker](${SEO_PATHS.scamCheck}) to see the warning signs before you reply. The US Federal Trade Commission also keeps a guide to [job scams](https://consumer.ftc.gov/articles/job-scams).`,
        },
        {
          type: "p",
          text: "Not every quiet post is a ghost job, either. Indeed lists ordinary reasons you may not hear back: too many applicants, slipping schedules, delayed budgets and changed plans. Some employers also keep evergreen posts open on purpose to hire all year.",
        },
      ],
    },
    {
      id: "check-the-careers-page",
      title: "Check 1: is it on the company's own careers page?",
      blocks: [
        {
          type: "p",
          text: "Job boards copy posts from each other, and copies can linger after the company has closed the role. Go to the company's website, find Careers or Jobs, and search for the title. If it's there, the company is at least still listing it. If it's only on a board, apply on the company's page if you can find the role there, or treat the board copy with suspicion.",
        },
        {
          type: "p",
          text: "Otto's jobs come from employers' own career sites (such as their Greenhouse, Lever, Ashby and Workday pages), so a job you find through Otto links back to the company's own listing.",
        },
      ],
    },
    {
      id: "check-the-date",
      title: "Check 2: how old is the post, and has it been reposted?",
      blocks: [
        {
          type: "p",
          text: "Look for a posted date on the company's page, not only the board's “posted 2 days ago,” which may count from when the board copied it. A post that has been open for months, or reappears with a fresh date every few weeks, is either hard to fill or not being filled. Both are worth knowing before you spend an evening on a tailored application.",
        },
      ],
    },
    {
      id: "check-recent-hiring",
      title: "Check 3: is the company hiring for anything right now?",
      blocks: [
        {
          type: "p",
          text: "A company in a hiring freeze can still have old posts up. A company that posted several new roles this month is more likely to be filling them.",
        },
        {
          type: "p",
          text: `Otto's free [hiring signals](${SEO_PATHS.hiringSignals}) page shows which companies posted openings for a role or skill in recent weeks, counted from employers' own career sites. Search the role you want and see whether the company turns up. Recent news about layoffs or a funding round is worth a quick search too.`,
        },
      ],
    },
    {
      id: "check-the-post",
      title: "Check 4: is the post specific, and does it ask for normal things?",
      blocks: [
        {
          type: "p",
          text: "Real openings usually name something concrete: the team, who the role reports to, a city or time zone, a tool stack, a project. A post that could describe the role at any company may have been written to collect resumes rather than fill one seat.",
        },
        {
          type: "p",
          text: `Also check that it asks for about what similar jobs ask for. The free [job post checker](${SEO_PATHS.jobPostChecker}) shows how many years and which skills similar open posts at the same level name. A junior title that asks for eight years of experience is a sign the post wasn't written with care.`,
        },
      ],
    },
    {
      id: "ask-a-person",
      title: "Check 5: is there a person you can ask?",
      blocks: [
        {
          type: "p",
          text: "If the post or the company's careers page names a recruiter, ask them directly. A one-line message is enough:",
        },
        {
          type: "example",
          title: "A question to the recruiter",
          context: "Made up; sent before you apply",
          text: "Hi Priya, I'm interested in the Operations Analyst role posted on your careers page. Before I apply, is the team still actively interviewing for it? Thanks, Alex",
          why: "It's polite, easy to answer in one line, and a real recruiter on a live role usually says yes and tells you what they're looking for.",
        },
      ],
    },
    {
      id: "rules-on-ghost-jobs",
      title: "Are ghost jobs illegal?",
      blocks: [
        {
          type: "p",
          text: "In most places there's no rule against them. One exception we've verified: in Ontario, Canada, employers with 25 or more employees must say in public job postings posted from January 1, 2026 whether the posting is for an existing vacancy, and must tell interviewed applicants whether a hiring decision has been made within 45 days of the last interview ([Ontario government](https://www.ontario.ca/document/your-guide-employment-standards-act-0/requirements-related-publicly-advertised-job), [Littler](https://www.littler.com/news-analysis/asap/canada-new-ontario-job-posting-requirements-force-january-1-2026)).",
        },
        {
          type: "p",
          text: "Proposals elsewhere come and go, so check your own state or country's labor department before relying on one.",
        },
      ],
    },
    {
      id: "apply-anyway",
      title: "Should you apply anyway?",
      blocks: [
        {
          type: "p",
          text: "Often, yes, but with less effort. If a post fails most checks, send your strong standard resume and move on; save tailored applications and personal notes for posts that pass. That way a ghost job costs you minutes, not an evening.",
        },
        {
          type: "tool",
          tool: "jobMatch",
          text: "For posts that pass, paste the post and your resume into the free job match check to see which of its skills your resume shows before you tailor anything.",
        },
        {
          type: "p",
          text: `If you're hearing nothing from real posts too, the problem may be the resume, not the market: run [the 10-minute resume diagnosis](${blogPath("why-am-i-not-getting-interviews")}).`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "What is a ghost job?",
      answer:
        "A job posting for a role the company isn't actively filling, or has no near-term plan to fill. It may be an old post never taken down, a post kept up to collect resumes, or a role that was paused after it went up.",
    },
    {
      question: "How can I tell if a company is actually hiring?",
      answer:
        "Check that the job is on the company's own careers page, that it was posted recently, and that the company has posted other roles lately. Otto's free hiring signals page shows which companies posted openings for a role in recent weeks.",
    },
    {
      question: "Are ghost jobs on LinkedIn and Indeed?",
      answer:
        "Any job board can carry them, because boards copy posts and may keep them up after the company closes the role. Checking the company's own careers page is the quickest way to tell.",
    },
    {
      question: "Is a ghost job the same as a fake job?",
      answer:
        "No. A ghost job comes from a real company that isn't filling the role. A fake job is a scam built to take your money or personal details. If someone asks you to pay, deposit a check or share bank details early, stop and check it.",
    },
    {
      question: "Are ghost jobs illegal?",
      answer:
        "Usually not. Ontario, Canada now requires employers with 25 or more employees to say whether a public posting is for an existing vacancy. Check your own state or country, since rules change.",
    },
  ],
  tools: ["scamCheck", "jobMatch", "resumeChecker"],
  related: ["entry-level-jobs-requiring-experience", "why-am-i-not-getting-interviews", "follow-up-email-after-applying"],
};
