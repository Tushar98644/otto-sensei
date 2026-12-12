import { PLANS } from "@/config/plans";
import { SEO_PATHS, atsPath, blogPath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

const OPENAI_DATA_CONTROLS = "https://help.openai.com/en/articles/7730893-data-controls-faq";
const GREENHOUSE_FILTER =
  "https://support.greenhouse.io/hc/en-us/articles/27104809835291-Talent-Filtering";
const TALEO_SEARCH =
  "https://docs.oracle.com/en/cloud/saas/taleo-enterprise/21c/otrcg/c-advancedsearchkeywords.html";

export const tailorResumeWithChatgpt: BlogArticle = {
  slug: "tailor-resume-with-chatgpt",
  title: "How to Tailor Your Resume With ChatGPT (Without Lying)",
  crumb: "Tailor a resume with ChatGPT",
  description:
    "Three copy-paste prompts to tailor your resume to a job description with ChatGPT, Claude or Gemini, without invented numbers, plus how to check the result.",
  topic: "Resumes",
  published: "2026-12-09",
  updated: "2026-12-12",
  author: BLOG_AUTHOR,
  lead: "Ask ChatGPT to “tailor my resume to this job” and it will, often by inventing a tool you never used or a number you can't explain. Split the job into three smaller prompts and it does the useful part, using the post's words for what you've really done, and leaves the rest alone.",
  top: {
    kind: "template",
    title: "Three prompts, in order",
    intro:
      "Use them in one chat so each step can see the last. They work in ChatGPT, Claude or Gemini. Fill in the brackets.",
    parts: [
      {
        label: "Prompt 1",
        hint: "List the must-haves",
        text: "Here is a job post. List its requirements in two groups: must-haves (anything stated as required, minimum or essential) and nice-to-haves. Use the post's exact words for every skill, tool and certification. Don't add anything the post doesn't say. [paste the job post]",
      },
      {
        label: "Prompt 2",
        hint: "Match each one to a real line",
        text: "Here is my resume. For each must-have on your list, quote the line from my resume that shows it, word for word. If no line shows it, write GAP. Don't rewrite anything yet, and don't guess at experience I didn't mention. [paste your resume, with contact details removed]",
      },
      {
        label: "Prompt 3",
        hint: "Rewrite only the matched lines",
        text: "Rewrite only the lines you quoted, so each uses the job post's exact word for the skill it shows. Keep every number, tool, employer and date exactly as I wrote them. Don't add new facts, numbers or tools. If a line can't use the post's word truthfully, leave it as it is and tell me why. Show each line before and after.",
      },
    ],
  },
  sections: [
    {
      id: "why-three-prompts",
      title: "Why three prompts work better than one",
      blocks: [
        {
          type: "p",
          text: "One big “tailor this” prompt asks the AI to do three jobs at once: read the post, judge your fit and write. It fills the gaps between them with guesses. Splitting it up keeps each step checkable:",
        },
        {
          type: "ul",
          items: [
            "**Prompt 1** gives you the post's must-haves in its own words. You'll use that list twice: once to match, once to check.",
            "**Prompt 2** shows you, line by line, what your resume already proves, and where the GAPs are. A GAP is information, not a problem to paper over.",
            "**Prompt 3** changes wording only. Your facts stay yours.",
          ],
        },
        {
          type: "p",
          text: "Then you edit. Read every rewritten line aloud and ask: could I explain this in an interview? If not, change it back.",
        },
      ],
    },
    {
      id: "what-to-remove",
      title: "What to remove before you paste",
      blocks: [
        {
          type: "ul",
          items: [
            "Your phone number, email and home address. The AI doesn't need them.",
            "Other people's names, like references or managers.",
            "Client names, internal project names and anything under a confidentiality agreement.",
            "Exact figures your employer treats as private, like revenue. Use a range or describe the scale.",
          ],
        },
        {
          type: "p",
          text: `In ChatGPT, you can stop your chats from being used to train models: turn off “Improve the model for everyone” under Settings, then Data controls, or use a Temporary Chat ([OpenAI help](${OPENAI_DATA_CONTROLS})). Claude and Gemini have their own privacy settings; check them before you paste.`,
        },
      ],
    },
    {
      id: "worked-example",
      title: "A worked example",
      blocks: [
        {
          type: "note",
          text: "The job post, the person and the lines below are made up, to show the method.",
        },
        {
          type: "p",
          text: "**The post:** a junior data analyst role. Prompt 1 returns these must-haves: SQL, Tableau, “stakeholder reporting” and “data quality checks”. Nice-to-haves: Python, Salesforce.",
        },
        {
          type: "p",
          text: "**The match:** Prompt 2 finds lines for SQL, reporting and data quality. Tableau comes back as a GAP: the resume says Power BI.",
        },
        {
          type: "example",
          title: "Before",
          context: "The original line",
          text: "Built weekly reports for the sales team using SQL and Power BI, and cleaned up duplicate records in our CRM.",
          why: "Accurate, but it buries two of the post's must-haves in general words: “reports for the sales team” and “cleaned up duplicate records”.",
        },
        {
          type: "example",
          title: "After",
          context: "Rewritten with Prompt 3, then edited",
          text: "Built weekly stakeholder reports for a 12-person sales team in SQL and Power BI; ran data quality checks that removed about 900 duplicate CRM records.",
          why: "Same facts, but now in the post's words, “stakeholder reports” and “data quality checks”. Power BI stays Power BI: the writer never used Tableau, so it isn't claimed.",
        },
        {
          type: "p",
          text: "What about the Tableau GAP? Don't write Tableau. If you've used a similar tool, the line above already shows it; you can say in an interview that you've used Power BI and are ready to pick up Tableau. If the post marks Tableau as a hard requirement, that's a fit question, not a wording one.",
        },
      ],
    },
    {
      id: "what-ai-gets-wrong",
      title: "What AI gets wrong when it tailors",
      blocks: [
        {
          type: "ul",
          items: [
            "**It invents.** New tools, rounder numbers, a team you didn't lead. These are the lines that fall apart in an interview.",
            "**It inflates verbs.** “Helped with” becomes “led”, and “supported” becomes “owned”. Change them back unless they're true.",
            "**It swaps exact words for close ones.** “K8s” for “Kubernetes”, “JS” for “JavaScript”. That matters for search, below.",
            "**It sounds like AI.** Stock phrases like “spearheaded” and “leveraged cross-functional synergies” stand out to people who read resumes all day.",
          ],
        },
        {
          type: "p",
          text: `The exact-word problem is real in some hiring systems. In Greenhouse's keyword filter, a word in your application counts only if it matches the recruiter's search word exactly ([Greenhouse help](${GREENHOUSE_FILTER})). Taleo's keyword search also matches exact words, unless the recruiter turns on Related Terms ([Oracle docs](${TALEO_SEARCH})). Use the post's spelling, and write short forms both ways once: “Kubernetes (K8s)”. More in the [Greenhouse](${atsPath("greenhouse")}) and [Taleo](${atsPath("taleo")}) guides.`,
        },
        {
          type: "tool",
          tool: "aiResumeCheck",
          text: "Paste the rewritten resume into the free AI resume check to see which lines read like stock AI writing, and how to make them sound like you again.",
        },
      ],
    },
    {
      id: "check-the-result",
      title: "Check the result against the post",
      blocks: [
        {
          type: "p",
          text: "Go back to the must-have list from Prompt 1. Every must-have you truly meet should now have at least one line that shows it, in the post's words. Then check with a tool that didn't write the resume:",
        },
        {
          type: "tool",
          tool: "jobMatch",
          text: "Paste the post and your tailored resume into the free job match check. It lists the skills the post names and which ones your resume shows. Anything still missing is either a GAP or a line that needs the post's word.",
        },
        {
          type: "p",
          text: `Then run the changed lines through the free [resume bullet checker](${SEO_PATHS.bulletChecker}) to catch weak starts and lines without a result.`,
        },
      ],
    },
    {
      id: "save-versions",
      title: "Save each version and note which one you sent",
      blocks: [
        {
          type: "p",
          text: `Name each file for the job, like “Resume-DataAnalyst-Acme-v2.pdf”, and write the file name down where you track applications. When the recruiter calls two weeks later, you'll want the version they read. The [free Google Sheets tracker template](${blogPath("job-application-tracker-google-sheets")}) has a Resume version column for this.`,
        },
      ],
    },
    {
      id: "when-to-stop",
      title: "How long to spend, and when to stop",
      blocks: [
        {
          type: "p",
          text: "With the prompts saved, tailoring takes a few minutes for the AI and somewhat longer for your edit. Spend that time on jobs you fit. Skip tailoring when:",
        },
        {
          type: "ul",
          items: [
            `**A must-have is a firm no**, like a license you don't hold or a country you can't work in. The application form will likely turn you down anyway; see [knockout questions](${blogPath("instant-rejection-knockout-questions")}).`,
            "**Prompt 2 finds mostly GAPs.** Rewording can't fix a fit problem.",
            "**You're rewriting the whole resume.** Tailoring should change a handful of lines, not your story.",
          ],
        },
      ],
    },
    {
      id: "the-shortcut",
      title: "The shortcut",
      blocks: [
        {
          type: "p",
          text: `On ${PLANS.pro.name}, Otto tailors a copy of your resume to a job post for you, with ${PLANS.pro.limits.tailor} tailored versions a month, and you still read every line before you send it. Otto for Chrome's Fill with Otto, also ${PLANS.pro.name}, then fills Workday, Greenhouse, Lever and Ashby application forms from that resume and never presses Submit ([see plans](/pricing)). The job match check and the other checks in this article stay free.`,
        },
        {
          type: "p",
          text: "Still comparing AI tools for your job hunt? Directories such as [AIMYTOOL](https://aimytool.com/) list them by category, and Otto Sensei is listed there too.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Is it OK to use ChatGPT to tailor my resume?",
      answer:
        "Yes, as long as every line stays true. Using AI to put your real experience in the job post's words is editing. Letting it add tools, numbers or titles you don't have is where it goes wrong.",
    },
    {
      question: "Can recruiters tell if I used ChatGPT on my resume?",
      answer:
        "They often notice stock phrases and lines that sound the same, more than the tool itself. Edit the output into your own voice, keep your real numbers, and run it through an AI writing check before you send it.",
    },
    {
      question: "Should I paste the whole job post into ChatGPT?",
      answer:
        "Yes, the whole post, including the requirements and the “about the role” part. Leave out the company's legal boilerplate if it's long. The first prompt pulls out what matters.",
    },
    {
      question: "Does this work in Claude or Gemini?",
      answer:
        "Yes. The prompts are plain instructions and work in any of the big chat assistants. Keep all three steps in one chat so each one can see the earlier answers.",
    },
    {
      question: "What should I do with the GAPs?",
      answer:
        "Leave them out of the resume. If you have something close, say it plainly in its own words. If a GAP is a must-have, decide whether this job is a fit before you spend more time on it.",
    },
  ],
  tools: ["jobMatch", "aiResumeCheck", "bulletChecker"],
  related: [
    "quantify-resume-without-numbers",
    "instant-rejection-knockout-questions",
    "can-ats-read-pdf",
  ],
};
