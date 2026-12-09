import { SEO_PATHS, atsPath, blogPath, comparePath } from "../../paths";
import { BLOG_AUTHOR } from "../author";
import type { BlogArticle } from "../types";

const GREENHOUSE_PARSE =
  "https://support.greenhouse.io/hc/en-us/articles/200989175-Unsuccessful-resume-parse";
const LEVER_PARSING = "https://help.lever.co/s/article/Understanding-Resume-Parsing";
const WORKDAY_PARSING =
  "https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/candidates/set-up-prospects-and-candidates/hdc1552497830785.html";
const TALEO_SEARCH =
  "https://docs.oracle.com/en/cloud/saas/taleo-enterprise/21c/otrcg/c-advancedsearchkeywords.html";
const WORKABLE_FILES =
  "https://help.workable.com/hc/en-us/articles/115012238108-What-types-of-files-can-be-uploaded-on-the-application-form";
const SAP_PARSING = "https://userapps.support.sap.com/sap/support/knowledge/en/2081576";
const RECRUITEE_PARSING = "https://support.recruitee.com/articles/4752121";

export const canAtsReadPdf: BlogArticle = {
  slug: "can-ats-read-pdf",
  title: "Can ATS Read PDF, Canva or Two-Column Resumes? Test Yours",
  crumb: "Can ATS read your resume?",
  description:
    "Can hiring software read a PDF, a Canva design or a two-column resume? What Greenhouse, Workday, Lever and others say, and how to test your own file free.",
  topic: "Resumes",
  published: "2026-12-09",
  updated: "2026-12-09",
  author: BLOG_AUTHOR,
  lead: "Yes, the big hiring systems read PDFs, as long as the text is real text. The trouble comes from layout: images, text boxes, sidebars and some columns. Here's what each system's maker says, and how to test your own file in a minute.",
  top: {
    kind: "tool",
    tool: "resumeChecker",
    title: "Test your file in 60 seconds",
    intro:
      "Upload your PDF or Word resume to the free resume checker. It shows the text hiring software pulls from your file, in reading order, and flags columns, text boxes and contact details stuck in a header. No account needed. No upload? Open your PDF, select all, copy, and paste into a plain text editor: what you see is roughly what a reader gets.",
  },
  sections: [
    {
      id: "short-answer",
      title: "The short answer",
      blocks: [
        {
          type: "ul",
          items: [
            "**PDF:** yes, if you can highlight the text. A scanned or image-only PDF can't be read.",
            "**Word (DOCX):** yes. Taleo and Workable both list Word files in their docs.",
            "**Canva:** often, but its sidebars, text frames and icons can scramble the reading order. Test it.",
            "**Two columns:** sometimes. Greenhouse and Recruitee both say columns trip their readers up.",
          ],
        },
        {
          type: "p",
          text: "Every employer sets up its hiring system differently, so nobody can promise how a given company will treat your file. What you can do is check that your file gives up its text cleanly, in the right order.",
        },
      ],
    },
    {
      id: "by-system",
      title: "What each hiring system says about files and layout",
      blocks: [
        {
          type: "p",
          text: "Each row comes from the system maker's own help pages or docs.",
        },
        {
          type: "table",
          caption: "Resume files and layouts, by hiring system",
          head: ["System", "What its docs say", "Source"],
          rows: [
            [
              `[Greenhouse](${atsPath("greenhouse")})`,
              "Can't read resumes over 2.5 MB. Columns, tables, and contact details in a header, footer or text box trip it up.",
              `[Greenhouse help](${GREENHOUSE_PARSE})`,
            ],
            [
              `[Lever](${atsPath("lever")})`,
              "Can't read images, or likely any file whose text you can't highlight.",
              `[Lever help](${LEVER_PARSING})`,
            ],
            [
              `[Workday](${atsPath("workday")})`,
              "What it reads varies with layout and word order; files without images work best. Never fills Skills or Languages.",
              `[Workday docs](${WORKDAY_PARSING})`,
            ],
            [
              `[Taleo](${atsPath("taleo")})`,
              "Keyword search reads attached PDF, Word, RTF, text and HTML files.",
              `[Oracle docs](${TALEO_SEARCH})`,
            ],
            [
              `[Workable](${atsPath("workable")})`,
              "Takes PDF, DOC, DOCX, RTF, HTML or ODT, up to 5 MB.",
              `[Workable help](${WORKABLE_FILES})`,
            ],
            [
              `[SAP SuccessFactors](${atsPath("successfactors")})`,
              "Scanned PDFs, or PDFs made from images, don't read properly. Dropdowns never fill from your resume.",
              `[SAP note](${SAP_PARSING})`,
            ],
            [
              `[Recruitee](${atsPath("recruitee")})`,
              "Columns, graphics, text in images, or an email only in the header or footer often trip it up.",
              `[Recruitee help](${RECRUITEE_PARSING})`,
            ],
          ],
        },
        {
          type: "p",
          text: `The pattern is the same everywhere: real text, one reading order, contact details in the body. The [ATS guides](${SEO_PATHS.ats}) have the full notes for each system.`,
        },
      ],
    },
    {
      id: "pdf-or-word",
      title: "PDF or Word: which should you send?",
      blocks: [
        {
          type: "ol",
          items: [
            "**If the job post or form names a format, use it.** That settles it.",
            "**Otherwise, a PDF with real text is a fine default.** It looks the same on every screen, and every system above reads it.",
            "**Send a DOCX** if your PDF fails the highlight test and you can't fix the export, or if a recruiter asks for an editable file.",
            "**Keep it small.** Greenhouse stops at 2.5 MB and Workable at 5 MB. A text resume is usually far smaller; a big file usually means an embedded image or font.",
          ],
        },
      ],
    },
    {
      id: "canva",
      title: "Can ATS read Canva resumes?",
      blocks: [
        {
          type: "p",
          text: "Canva exports real text, so the words are usually there. The problem is order. A Canva design is a set of boxes placed on a page, and a reader may take them in the order they were added, not the order your eye reads them. A skills sidebar can end up in the middle of a job, or your name can land at the bottom.",
        },
        {
          type: "ul",
          items: [
            "Pick a single-column design, or move the sidebar content into the main column.",
            "Put your email and phone in the body, not in a header band or a shape.",
            "Swap icons (a phone glyph, an envelope) for words: “Phone”, “Email”.",
            "Download as a standard PDF, and don't choose any option that flattens the file into an image.",
            "Run the copy-paste test or the resume checker on the downloaded file.",
          ],
        },
        {
          type: "p",
          text: `Want a layout that's one column from the start? The [Otto vs Canva comparison](${comparePath("canva")}) shows the difference for resumes.`,
        },
      ],
    },
    {
      id: "two-columns",
      title: "Can ATS read a two-column resume?",
      blocks: [
        {
          type: "p",
          text: "Sometimes. A reader that goes straight across the page mixes the two columns line by line: half a job title, then half a skill. A reader that understands columns gets it right. You can't know which one an employer runs, and Greenhouse and Recruitee both list columns as a known problem.",
        },
        {
          type: "p",
          text: "The resume checker flags a two-column layout and shows the order it reads your text in. If the order is wrong there, assume it's wrong in some hiring systems too. If it reads cleanly, you're in better shape, but one column is still the safer choice.",
        },
      ],
    },
    {
      id: "other-layout-details",
      title: "Headers, icons, tables, links and fonts",
      blocks: [
        {
          type: "table",
          caption: "Smaller layout choices and what to do",
          head: ["Element", "The risk", "What to do"],
          rows: [
            [
              "Header and footer",
              "Greenhouse and Recruitee say contact details only there can be missed",
              "Put your name, email and phone in the body",
            ],
            ["Tables", "Cells can be read out of order", "Use plain lines and tabs instead"],
            [
              "Icons and symbols",
              "Read as odd characters, or skipped",
              "Use words: Email, Phone, LinkedIn",
            ],
            [
              "Links",
              "A link hidden behind a word may not survive",
              "Show the address as text, like linkedin.com/in/yourname",
            ],
            [
              "Fonts",
              "Unusual fonts can turn letters into the wrong characters",
              "Use a common font and run the copy-paste test",
            ],
            [
              "Bullets, bold, italics",
              "Rarely a problem on their own",
              "Use simple round bullets and keep formatting light",
            ],
          ],
        },
      ],
    },
    {
      id: "scanned-pdfs",
      title: "Scanned and image-only PDFs",
      blocks: [
        {
          type: "p",
          text: "A scan, a phone photo saved as a PDF, or a design exported as a picture contains no text at all, only pixels. Lever and SAP both say their readers can't handle these. The test is simple: if you can't highlight a word in the PDF, start again from the original document and export a fresh PDF, or send a DOCX.",
        },
      ],
    },
    {
      id: "the-fix",
      title: "The fix: a one-column template",
      blocks: [
        {
          type: "p",
          text: `If your file fails the test, the quickest fix is usually a new layout, not a new resume. Otto's [resume templates](${SEO_PATHS.resumeTemplates}) are each one column of real text, and each PDF is tested by reading it back. Two of them, Classic and Compact, are free to download as PDFs. You can paste your content into the [resume builder](${SEO_PATHS.resumeBuilder}) and switch formats without retyping.`,
        },
        {
          type: "p",
          text: `Applying through Workday? [Workday resume autofill not working](${blogPath("workday-resume-autofill-not-working")}) covers what to check on the form itself.`,
        },
      ],
    },
  ],
  faq: [
    {
      question: "Can ATS read a PDF made with LaTeX?",
      answer:
        "Usually, since LaTeX makes real text. Some fonts and special characters come out wrong when copied, so run the copy-paste test or the resume checker and fix anything that turns into odd symbols.",
    },
    {
      question: "Is a Google Docs resume OK for ATS?",
      answer:
        "Yes. Use File, then Download, and pick PDF or Word. Both keep real text. Don't send a share link unless the form asks for one.",
    },
    {
      question: "Does my resume have to be one page for ATS?",
      answer:
        "No. Page count doesn't affect whether the text can be read. Length is about the person reading it: one page is common early in a career, two is normal with more experience.",
    },
    {
      question: "Can ATS read bullet points?",
      answer:
        "Yes. Simple round bullets are fine. Unusual symbols, like arrows or checkmarks from a special font, can turn into odd characters, so test them.",
    },
    {
      question: "Can ATS read hyperlinks?",
      answer:
        "It reads the text you see. If the link sits behind a word like “Portfolio”, the address may be lost, so write the address out in full.",
    },
  ],
  tools: ["resumeChecker", "jobMatch", "bulletChecker"],
  related: [
    "workday-resume-autofill-not-working",
    "tailor-resume-with-chatgpt",
    "quantify-resume-without-numbers",
  ],
};
