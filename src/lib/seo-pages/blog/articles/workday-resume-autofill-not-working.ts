import { PLANS } from "@/config/plans";
import { SEO_PATHS, atsPath, blogPath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

const WORKDAY_PARSING =
  "https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/candidates/set-up-prospects-and-candidates/hdc1552497830785.html";
const LEVER_PARSING = "https://help.lever.co/s/article/Understanding-Resume-Parsing";
const NEVADA_NOTICE =
  "https://workday.nevada.edu/resume-parsing-on-the-career-site-is-not-functional/";
const WORKDAY_CANDIDATE_PROFILE = "https://blog.workday.com/en-us/workday-candidate-profile.html";

export const workdayResumeAutofillNotWorking: BlogArticle = {
  slug: "workday-resume-autofill-not-working",
  title: "Workday Resume Autofill Not Working? 7 Fixes to Try",
  crumb: "Workday autofill fixes",
  description:
    "Workday's resume autofill skipped your skills or split your jobs? Seven fixes based on Workday's own docs, plus a checklist to run before you press Next.",
  topic: "Applications",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "You uploaded your resume, and Workday filled in half the form wrong: jobs merged, dates missing, skills empty. Some of that is by design, and most of the rest comes from the file's layout. Here are seven fixes, starting with what Workday's own documentation says.",
  top: {
    kind: "checklist",
    title: "Run this before you upload to Workday",
    intro:
      "One item per fix below. Most applicants only need the first five.",
    items: [
      "Plan to type your Skills and Languages by hand. Workday's reader never fills them.",
      "Use a one-column resume with no images, tables or text boxes.",
      "Give each job a clear line: title, employer, and dates like “Mar 2023 to Present”.",
      "Upload a PDF whose text you can highlight, or a DOCX.",
      "Check every filled page before you press Next: job splits, dates, degree and school.",
      "Keep a copy-paste block of your jobs and answers for the parts you retype.",
      "If a browser or password-manager autofill fights the form, turn it off for that page.",
    ],
  },
  sections: [
    {
      id: "two-problems",
      title: "First, which autofill is failing?",
      blocks: [
        {
          type: "p",
          text: "“Autofill” means two different things on a Workday application, and the fixes differ:",
        },
        {
          type: "ul",
          items: [
            "**Workday's own resume reader.** Many career sites start with an “Autofill with Resume” option. Workday reads your file and fills in My Experience: jobs, education and so on. Problems here come from the file.",
            "**Your browser, password manager or an extension.** These fill boxes by guessing what each field wants. Problems here come from the guess: your phone number in the extension field, your street in the city box.",
          ],
        },
        {
          type: "p",
          text: "Fixes 1 to 5 are about Workday's reader. Fixes 6 and 7 are about getting through the form faster when the reader can't help.",
        },
      ],
    },
    {
      id: "fix-1-skills",
      title: "Fix 1: Type your skills and languages yourself",
      blocks: [
        {
          type: "p",
          text: `This one isn't a bug. Workday's admin guide says its resume reader doesn't fill the Skills or Languages fields at all ([Workday docs](${WORKDAY_PARSING})). If they're empty after the upload, everything is working as designed.`,
        },
        {
          type: "p",
          text: "Type the skills from your resume that the job post also names, using the post's spelling. The skills box usually suggests matches as you type; pick the closest one.",
        },
      ],
    },
    {
      id: "fix-2-layout",
      title: "Fix 2: One column, no images, tables or text boxes",
      blocks: [
        {
          type: "p",
          text: `The same Workday page says what the reader pulls out depends on the file's layout and word order, and that files without images work best ([Workday docs](${WORKDAY_PARSING})). A two-column template, a sidebar with your skills, or jobs laid out in a table can all come out in the wrong order.`,
        },
        {
          type: "p",
          text: `If your resume was built in a design tool, make a plain one-column copy just for applications. The free [resume templates](${SEO_PATHS.resumeTemplates}) include two one-column formats you can download as PDFs. [Can ATS read PDF, Canva or two-column resumes?](${blogPath("can-ats-read-pdf")}) explains what goes wrong with each layout.`,
        },
      ],
    },
    {
      id: "fix-3-headers-dates",
      title: "Fix 3: Clear job headers and plain dates",
      blocks: [
        {
          type: "p",
          text: "This one isn't from Workday's docs; it's the most common fix applicants and career centers suggest. A reader has to work out where one job ends and the next begins, and it leans on the job title, employer and dates to do it.",
        },
        {
          type: "ul",
          items: [
            "Put each job's title, employer and dates on their own line or two, in the same order every time.",
            "Write dates the same way throughout: “Mar 2023 to Present” or “03/2023 to 05/2025”. Avoid seasons and years alone.",
            "If you held two roles at one company, give each its own title and dates.",
            "Use plain section headings: Experience, Education, Skills.",
          ],
        },
      ],
    },
    {
      id: "fix-4-file",
      title: "Fix 4: A PDF with real text, or a DOCX",
      blocks: [
        {
          type: "p",
          text: `Open your PDF and try to highlight a sentence. If you can't, the file is a picture of text, and readers can't pull anything from it. Lever's help center says the same about its own reader: it can't read images, or likely any file whose text you can't highlight ([Lever help](${LEVER_PARSING})). Export again from Word or Google Docs, or upload a DOCX instead.`,
        },
        {
          type: "tool",
          tool: "resumeChecker",
          text: "Upload your file to the free resume checker to see the text hiring software pulls from it, in the order it reads it. If your jobs come out jumbled there, Workday will likely jumble them too.",
        },
      ],
    },
    {
      id: "fix-5-check-each-page",
      title: "Fix 5: Check every filled page before you press Next",
      blocks: [
        {
          type: "p",
          text: "Even a clean file needs a check. Look for these on the My Experience page:",
        },
        {
          type: "ul",
          items: [
            "Two jobs merged into one, or one job split into two.",
            "Bullet points pasted into the wrong job's description.",
            "A current job with an end date, or a past job marked current.",
            "Degree and field of study left blank. These are often dropdowns, which readers tend not to fill.",
            "Your name, email or phone pulled from the wrong place.",
          ],
        },
        {
          type: "p",
          text: "Fix them on the page. What the recruiter reads is often the form, not your file.",
        },
      ],
    },
    {
      id: "fix-6-copy-paste-block",
      title: "Fix 6: Keep a copy-paste block",
      blocks: [
        {
          type: "p",
          text: "Workday forms ask for the same things every time. Keep a plain text note with each job and answer laid out in the order the form asks, and paste field by field.",
        },
        {
          type: "example",
          title: "One job, ready to paste",
          context: "Made-up details; swap in your own",
          text: "Job title: Customer Support Specialist | Company: Brightline Software | Location: Austin, TX | From: 04/2023 | To: Present | Role description: Answered about 40 chat and email tickets a day for a scheduling app. Wrote 12 help articles that the team still links in replies. Trained three new hires on our ticket tool.",
          why: "Each piece matches a Workday field, the dates use one format, and the description pastes cleanly into one box.",
        },
        {
          type: "p",
          text: "Add your standard answers to the same note: work authorization, sponsorship, notice period, pay expectations, how you heard about the job. Answer them the same way every time.",
        },
      ],
    },
    {
      id: "fix-7-extension",
      title: "Fix 7: Use an autofill tool that knows Workday",
      blocks: [
        {
          type: "p",
          text: "General browser autofill was built for checkout pages, not multi-page job forms, so it often guesses wrong. If it keeps filling the wrong boxes on a Workday page, turn it off for that page and paste from your block instead.",
        },
        {
          type: "p",
          text: `Otto for Chrome is built for these forms. On ${PLANS.pro.name}, Fill with Otto fills Workday, Greenhouse, Lever and Ashby applications from your resume and saved answers. Anything it isn't sure about waits for you, it leaves self-identification and consent questions to you, and it never presses Submit ([see plans](/pricing)). The badge and skills match in Otto for Chrome are free ([free tools](${SEO_PATHS.freeTools})).`,
        },
      ],
    },
    {
      id: "when-the-site-is-broken",
      title: "When it's not you: the career site's reader is off",
      blocks: [
        {
          type: "p",
          text: `Sometimes resume reading is broken or switched off on an employer's site. The University of Nevada, for example, posted a notice that its career site's resume parsing wasn't filling anything in, and told applicants to enter their details by hand ([notice](${NEVADA_NOTICE})). If a clean, one-column file fills nothing at all, skip autofill and use “Apply Manually” if the site offers it.`,
        },
      ],
    },
    {
      id: "keep-a-list",
      title: "Every employer means a new Workday account",
      blocks: [
        {
          type: "p",
          text: `Each employer runs its own Workday site, so you usually create an account and upload your resume again for each company. Workday has announced a reusable [Candidate Profile](${WORKDAY_CANDIDATE_PROFILE}) that fills standard fields from saved details, expected in early 2027. Until then, keep a list of where you applied and your login email for each. The [free Google Sheets job tracker template](${blogPath("job-application-tracker-google-sheets")}) has a column for the hiring system, and [Workday application status meanings](${blogPath("workday-application-status")}) explains what you'll see after you apply.`,
        },
        {
          type: "p",
          text: `More on what Workday's docs say about resumes is in the [Workday guide](${atsPath("workday")}).`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "Why doesn't Workday fill in my skills?",
      answer:
        "Workday's resume reader doesn't fill the Skills or Languages fields, according to Workday's own admin guide. Type them in yourself, using the job post's spelling.",
    },
    {
      question: "Why does Workday merge or split my jobs?",
      answer:
        "The reader works out where each job starts from the layout, titles and dates. Columns, tables and mixed date formats confuse it. A one-column file with a clear title, employer and dates line for each job usually fixes it.",
    },
    {
      question: "Should I upload a PDF or Word file to Workday?",
      answer:
        "Either works if the text is real. Check that you can highlight the text in your PDF; if you can't, upload a DOCX instead. If the job post asks for one format, use that.",
    },
    {
      question: "Can I skip Workday's resume autofill?",
      answer:
        "Usually yes. Many Workday career sites offer an Apply Manually option, and you can still attach your resume file. It takes longer, but you control every field.",
    },
    {
      question: "Does a bad autofill hurt my application?",
      answer:
        "It can if you leave mistakes in, since recruiters often read the filled-in form. Check every page before you press Next and fix what came out wrong.",
    },
  ],
  tools: ["resumeChecker", "jobMatch"],
  related: ["can-ats-read-pdf", "workday-application-status", "job-application-tracker-google-sheets"],
};
