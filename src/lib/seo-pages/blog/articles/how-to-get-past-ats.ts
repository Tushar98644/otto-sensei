import { SEO_PATHS, atsPath, blogPath, comparePath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

export const howToGetPastAts: BlogArticle = {
  slug: "how-to-get-past-ats",
  title: "How to Get Past ATS: What the Software's Own Docs Say",
  crumb: "How to get past ATS",
  description:
    "How to get past an ATS, from the makers' own docs: what Greenhouse, Workday and Taleo really filter, what's a myth, and the four things you control.",
  topic: "ATS",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "An applicant tracking system (ATS) mostly stores, searches and sorts applications; people still make most of the calls. The automatic rejections that do happen come mainly from form answers. To get past it, give it a file it can read, the exact words for skills you really have, and honest form answers.",
  top: {
    kind: "tool",
    tool: "resumeChecker",
    title: "First, see what the software reads",
    intro:
      "Upload your resume to the free resume checker to see the text hiring software pulls from it and which file checks pass. No account needed.",
  },
  sections: [
    {
      id: "what-an-ats-does",
      title: "What an ATS actually does",
      blocks: [
        {
          type: "p",
          text: "An ATS is the employer's database of applicants. Reading the makers' own help pages, it does four jobs:",
        },
        {
          type: "ol",
          items: [
            "**Stores** your application: it copies text from your resume into fields and keeps the file.",
            "**Runs the form:** the questions on the application, including ones that can reject some answers automatically.",
            "**Searches:** recruiters filter applicants by keywords, location and answers.",
            "**Sorts:** some systems rank or grade applicants against the job, often with AI the employer turns on.",
          ],
        },
        {
          type: "p",
          text: "Only the second job, the form, routinely says no without a person. The rest decide who gets read first and who turns up in a search.",
        },
      ],
    },
    {
      id: "myth-vs-fact",
      title: "Myth vs fact, from the makers' docs",
      blocks: [
        {
          type: "table",
          caption: "Common ATS claims checked against the software makers' own documentation",
          head: ["Myth", "What the docs say", "Source"],
          rows: [
            [
              "The ATS reads your resume and bins most of them",
              "Greenhouse's AI labels applicants from Strong match to Limited match and, Greenhouse says, never advances or rejects anyone by itself.",
              "[Greenhouse](https://support.greenhouse.io/hc/en-us/articles/41396009937307-Talent-Matching)",
            ],
            [
              "Nothing is ever rejected automatically",
              "Employers can set the form to reject some answers to yes/no and pick-from-a-list questions automatically.",
              "[Greenhouse](https://support.greenhouse.io/hc/en-us/articles/360000653472-Auto-reject)",
            ],
            [
              "Close enough words still count",
              "In Greenhouse's keyword filter, a word counts only if it matches the recruiter's search word exactly. Taleo matches exact words unless the recruiter turns on Related Terms.",
              "[Greenhouse](https://support.greenhouse.io/hc/en-us/articles/27104809835291-Talent-Filtering), [Oracle](https://docs.oracle.com/en/cloud/saas/taleo-enterprise/21c/otrcg/c-advancedsearchkeywords.html)",
            ],
            [
              "PDFs can't be read",
              "Taleo's keyword search reads PDF, Word, RTF, text and HTML files. The trouble is scans and images, not PDFs as such.",
              "[Oracle](https://docs.oracle.com/en/cloud/saas/taleo-enterprise/21c/otrcg/c-advancedsearchkeywords.html), [SAP](https://userapps.support.sap.com/sap/support/knowledge/en/2081576)",
            ],
            [
              "Any layout works now",
              "Greenhouse says columns, tables and contact details in a header, footer or text box trip up its resume reader.",
              "[Greenhouse](https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse)",
            ],
            [
              "A skills section is enough",
              "Workday's resume reader never fills in the Skills field from your resume.",
              "[Workday](https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/candidates/set-up-prospects-and-candidates/hdc1552497830785.html)",
            ],
          ],
        },
        {
          type: "note",
          text: "**About the famous rejection statistic.** You'll often read that most resumes are rejected by software before a person sees them. Hiration traced that number to a study “published nowhere, by a resume-writing company that no longer exists, sometime around 2012” ([Hiration](https://www.hiration.com/blog/ats-auto-reject-resume-myth/)). We found no maker's doc that supports it either.",
        },
      ],
    },
    {
      id: "where-rejection-is-automatic",
      title: "Where automatic rejection is real: the form",
      blocks: [
        {
          type: "p",
          text: "Knockout questions are documented by almost every maker. A wrong answer to a disqualifier question rejects you in SAP SuccessFactors, and employers can set a minimum score on rated questions ([SAP](https://userapps.support.sap.com/sap/support/knowledge/en/2204476)). Workable's knock-out answers disqualify you without telling you ([Workable](https://help.workable.com/hc/en-us/articles/115012238688)). Ashby can reject an application the moment it's sent, based on its answers ([Ashby](https://docs.ashbyhq.com/auto-reject-applications)). More in [rejected minutes after applying](" +
            blogPath("instant-rejection-knockout-questions") +
            ").",
        },
        {
          type: "ul",
          items: [
            "Read every yes/no question twice. “Will you now or in the future require sponsorship?” is not the same as “Are you authorized to work?”",
            "Answer truthfully. A wrong “yes” to get past a knockout can come out later, at the offer or a background check, which is worse.",
            "Keep your answers consistent across jobs at the same company. Many systems keep one candidate profile per person at each employer.",
          ],
        },
      ],
    },
    {
      id: "search",
      title: "Search: the exact words still matter",
      blocks: [
        {
          type: "p",
          text: "When a recruiter filters a pile of applicants by keyword, the system looks for the word they typed. If the post says “Salesforce” and your resume says “CRM,” you may not turn up. Use the post's own words for skills you really have, spelled the same way, and include both the short and long form where it's natural (“search engine optimization (SEO)”).",
        },
        {
          type: "tool",
          tool: "jobMatch",
          text: "Paste the job post and your resume into the free job match check to see which skills the post names and which ones your resume shows.",
        },
      ],
    },
    {
      id: "sorting-and-ai",
      title: "Sorting and AI grades: one line per must-have",
      blocks: [
        {
          type: "p",
          text: "Newer AI features check you against the job's requirements one by one, and they are usually something the employer has to turn on:",
        },
        {
          type: "ul",
          items: [
            "Where an employer opts in to Workday HiredScore's newer grading, it checks each listed qualification against your resume; meeting every basic one earns an A or B ([Workday](https://doc.workday.com/hiredscore/en-us/workday-hiredscore/hiredscore-release-notes/2026/august/wednesday--5th-august.html)).",
            "Ashby's AI review marks each of the team's criteria as met, not met or undecided, and recruiters can sort by the share of criteria met ([Ashby](https://docs.ashbyhq.com/ai-assisted-application-review)).",
            "The Workable Agent scores you against the team's requirements, and must-haves count double ([Workable](https://help.workable.com/hc/en-us/articles/38381544828695-Using-the-Workable-Agent)).",
          ],
        },
        {
          type: "p",
          text: `The lesson is the same everywhere: if you meet a requirement, give it a line on your resume that proves it. More in [how to write a resume for AI screening](${blogPath("resume-for-ai-screening")}).`,
        },
      ],
    },
    {
      id: "what-you-control",
      title: "What you control",
      blocks: [
        {
          type: "ol",
          items: [
            `**A file software can read.** One column, contact details in the body, real text rather than images. Check it with the free [resume checker](${SEO_PATHS.resumeChecker}), and see [can ATS read PDF or two-column resumes](${blogPath("can-ats-read-pdf")}).`,
            "**The exact words** from the post for skills you really have.",
            "**A line for each must-have**, with what you did and what came of it.",
            "**Honest, careful form answers**, since that's where most automatic rejections happen.",
          ],
        },
        {
          type: "p",
          text: `Each system works a little differently. Our [hiring systems hub](${SEO_PATHS.ats}) collects what each maker documents, such as [Greenhouse](${atsPath("greenhouse")}), [Workday](${atsPath("workday")}) and [Taleo](${atsPath("taleo")}).`,
        },
      ],
    },
    {
      id: "ats-score-tools",
      title: "What “ATS score” tools measure, and what they don't",
      blocks: [
        {
          type: "p",
          text: "Many resume sites sell an “ATS score.” None of the makers above publish a score you could check yourself, so these tools measure their own idea of a match: usually how many words from the post appear in your resume, plus some format checks. That can help you spot a missing skill. It can't tell you how a particular employer set up its system, which AI features it turned on, or what a recruiter will search for.",
        },
        {
          type: "p",
          text: `Treat any score as a to-do list, not a pass mark. For how one popular score tool compares with Otto, see [our Jobscan comparison](${comparePath("jobscan")}).`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "Do ATS automatically reject resumes?",
      answer:
        "Rarely for the resume alone. The documented automatic rejections come from form answers, such as knockout questions about work authorization or a required license. The resume is mostly stored, searched and, where the employer turns it on, graded for a recruiter.",
    },
    {
      question: "Is it true that most resumes never reach a human?",
      answer:
        "We found no source for it. The popular statistic traces back to an unpublished claim from a company that no longer exists, and the makers' own docs describe recruiters searching and sorting applications, not software deleting them.",
    },
    {
      question: "Should I copy the job description into my resume?",
      answer:
        "No. Use the post's exact words for skills and tools you really have, in lines that show how you used them. Pasting the description, or hiding it in white text, doesn't prove anything to the person who reads your resume.",
    },
    {
      question: "Is a PDF or a Word file better for an ATS?",
      answer:
        "Either works in most systems if it holds real text. Taleo's search reads both. Avoid scanned PDFs and files made from images, which SAP says don't read properly.",
    },
    {
      question: "Can an ATS read a two-column resume?",
      answer:
        "Often badly. Greenhouse lists columns and tables among the things that trip up its resume reader. A single column is the safer choice.",
    },
  ],
  tools: ["resumeChecker", "jobMatch", "bulletChecker"],
  related: ["instant-rejection-knockout-questions", "can-ats-read-pdf", "resume-for-ai-screening"],
};
