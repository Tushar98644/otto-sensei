// The home page (P2). The demo's names, emails, phone, file names and company names stay in code.
export default {
  meta: {
    title: "Free ATS resume checker and builder with AI",
    description:
      "Free ATS resume checker and builder with Otto's AI help, plus jobs ranked for your resume, application tracking, interview prep and a portfolio site.",
  },
  cta: {
    check: "Check my resume",
    continueWith: "Continue with {title}",
  },
  hero: {
    title: "Your whole job hunt,",
    // <b> is the words Otto's squiggle underlines.
    titleEm: "in <b>one place</b>.",
    lead: "Fix the problems with Otto's help, then see {count} open jobs ranked for you.",
    leadNoCount: "Fix the problems with Otto's help, then see open jobs ranked for you.",
    screenAlt:
      "Otto's check of Maya Chen's resume: two warnings to fix first, a two-column layout and an image, with the reason for each.",
    noSignup: "Free, no signup. Your file is read, then deleted.",
    another: "Or <link>check another file</link>. It's read, then deleted.",
    jobPost: "Have a job post? <link>Check your match</link>",
  },
  upload: {
    opening: "Opening {name} in the studio.",
    oneFile: "Choose one file at a time.",
    // checkFile in src/components/ui/file-check.ts.
    problems: {
      unsupported: "That file type isn't supported.",
      unsupportedKinds: "That file type isn't supported. Choose a {kinds} file.",
      kinds: "{first} or {last}",
      empty: "That file is empty. Choose another one.",
      tooBig: "That file is too big. The limit is {limit}.",
    },
    drop: "Drop your resume to check it",
    formats: "PDF or Word (.docx), up to {size}",
  },
  // The home page's feature rows, in order, each beside real product screens of the sample person, Maya Chen.
  features: {
    proIncluded: "Included in {pro} and {max}",
    chrome: "Otto for Chrome",
    chromeSoon: "Otto for Chrome, coming soon",
    newTab: "(opens in a new tab)",
    check: {
      title: "Columns can scramble what software reads",
      text: "Upload a PDF or Word file and see the plain text hiring software pulls out, with a reason for every check.",
      see: "What you see",
      reads: "What software reads",
      seeAlt:
        "Maya Chen's two-column resume as a PDF: skills, languages and education in a left column, her jobs on the right.",
      readsAlt:
        "The same resume as hiring software reads it: the left column's skills run into the lines of her jobs.",
      link: "How hiring software reads a resume",
    },
    lineFix: {
      title: "Fix weak lines with your own facts",
      text: "Otto shows what's weak in a line and asks for the missing fact. Then he rewrites it from your answer, and you keep, edit or skip it.",
      fact: "{fixes} fixes a month free with an account",
      answeredAlt: "Otto asks how many customers the person served; they answer 'About 150 a day'.",
      resultAlt:
        "Otto's version of the line from that answer: 'Served about 150 customers daily, making every smoothie to order and keeping service fast through weekend rush periods'.",
      link: "Try it on your resume",
    },
    jobs: {
      title: "{count} open jobs, ranked for your resume",
      titleNoCount: "Open jobs, ranked for your resume",
      text: "Otto reads companies' careers pages and public job feeds every day and ranks the jobs in your line of work. A free account shows your top {free}; Pro shows every match.",
      link: "Find my matches",
    },
    match: {
      title: "Your match, right on the job post",
      text: "On LinkedIn, Indeed and company career pages, Otto shows which of the post's skills your resume has and which it's missing. It's free with an account, and the post never leaves your browser.",
      alt: "Otto for Chrome beside a Senior Product Designer post on LinkedIn, showing the skills the resume has and the ones it's missing.",
      link: "Add to Chrome",
    },
    fill: {
      title: "Application forms filled in, not sent",
      text: "On Greenhouse, Lever, Ashby and Workday, Otto fills in your details from your resume and saved answers and attaches your resume. You check every answer and press Submit yourself.",
      alt: "A Greenhouse form filled with Maya Chen's details and resume. Otto's panel says 13 fields were filled, self-identification questions were left for her, and she should check every answer and press Submit.",
    },
    inbox: {
      title: "Job emails move the cards on your board",
      text: "Set one Gmail filter to forward job emails to Otto. A thank-you adds the job, an invite moves it to Interviewing, and a rejection closes it.",
      alt: "Maya Chen's Applications board after her job emails: Quill moved to Interviewing with the date from the invite, and Northwind moved to Rejected.",
      link: "How the tracker works",
    },
    interview: {
      title: "A prep pack for each interview",
      text: "Otto reads the job post and your resume, then writes the likely questions and stories from your own resume lines. Practice out loud, with Otto as the interviewer.",
      link: "More on interview prep",
    },
    portfolio: {
      title: "A portfolio site, not a resume web page",
      text: "Pick one of {count} designs and Otto fills it with your projects, work and links. We host it at ottosensei.com/p/your-name.",
      paperAlt:
        "Maya Chen's portfolio in the Paper design: her name in marker over a fox by the sea.",
      gazetteAlt:
        "The same portfolio in the Gazette design, set like an old newspaper: The Daily Chen.",
      link: "Make my portfolio",
    },
  },
  wontDo: {
    title: "What Otto won’t do",
    pledges: {
      score: {
        claim: "Make up a score.",
        reason: "You get clear checks with reasons, not a mystery number out of 100.",
      },
      numbers: {
        claim: "Invent your numbers.",
        reason: "Otto asks for your real numbers and results, and you approve every change.",
      },
      download: {
        claim: "Charge you to download.",
        reason: "Edit and download as many PDFs as you like. No paywall at the last step.",
      },
      file: {
        claim: "Keep your file.",
        reason:
          "We read your upload to get the text, then let it go. Your resumes stay in your browser unless you sign in to back them up. <link>How we handle data</link>",
      },
    },
  },
  pricingTeaser: {
    title: "Free for the basics.",
    titleEm: "More when the hunt gets busy.",
    free: "<b>{plan}:</b> check, fix and download {resumes} as a PDF, with {fixes} line fixes a month from Otto.",
    pro: "<b>{plan}, {price} a month:</b> tailoring, cover letters, every job match, up to {resumes} and {applications}. {close}",
    resumes: { one: "{count} resume", other: "{count} resumes" },
    trackedApplications: {
      one: "{count} tracked application",
      other: "{count} tracked applications",
    },
    trial: "Try {days} days for {price}.",
    link: "See pricing",
  },
  faq: {
    title: "Before you start",
    applications: { one: "{count} application", other: "{count} applications" },
    items: {
      free: {
        question: "Is it really free to download?",
        answer:
          "Yes. Editing, recruiter checks and PDF downloads are free, with no paywall at the last step, and Free includes {fixes} line fixes a month with Otto. Pro and Max add the rest of Otto's AI help, more formats, more resumes and Word downloads on top.",
      },
      ats: {
        question: "What is an ATS?",
        answer:
          "An applicant tracking system: the software most employers use to collect and sort applications. It reads the text in your file, and fancy layouts can scramble it. Otto shows you exactly what it reads.",
      },
      invent: {
        question: "Will Otto invent things on my resume?",
        answer:
          "No. Otto asks you for facts, like numbers and results, and only uses what you tell him. You review every change before it goes on your resume.",
      },
      talk: {
        question: "Can I talk instead of typing?",
        answer:
          "Yes. The boxes where you write for Otto have a microphone, including Otto's questions when he fixes a line. Press it and speak, then press it again when you're done. It works in any modern browser. In some browsers, like Brave and Firefox, you'll need to be signed in. Otto keeps only the text.",
      },
      account: {
        question: "Do I need an account?",
        answer:
          "Not to check, edit or download. Backups and Otto's {fixes} line fixes a month need a free account: sign in with Google or an emailed 6-digit code, no password. The rest of Otto's AI help, the full list of job matches (Free shows your closest {matches}) and tracking more than {applications} come with {pro}. {trialHeadline}: {trialSentence}",
      },
      data: {
        question: "Where is my data stored?",
        answer:
          "Your resumes are saved in your browser. If you sign in, we also keep a backup so you can open them on any device. We read uploaded files to get the text, then let them go. Details are in our <link>privacy policy</link>.",
      },
      cancel: {
        question: "Can I cancel anytime?",
        answer:
          "Yes. Cancel your plan from your account page whenever you like. You keep it until the end of the period you paid for, and you aren't charged again.",
      },
      anyJob: {
        question: "Does it work for any job?",
        answer:
          "Yes, from your first job to senior roles, in any field. Tailoring works with any job post you paste in. Otto reads resumes written in English best. The <link>resume examples</link> show {count} jobs, from freshers to sales.",
      },
    },
  },
  finalCta: {
    otto: "Otto the otter, reading a resume",
    title: "See what the software sees.",
  },
} as const;
