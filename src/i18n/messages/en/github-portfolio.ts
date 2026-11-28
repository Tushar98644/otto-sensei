// The GitHub to portfolio page for developers; plan names, prices and limits come from src/config/plans.ts.
export default {
  meta: {
    title: "Turn your GitHub into a portfolio website",
    description:
      "Connect GitHub and Otto drafts portfolio projects from your public repos and merged pull requests. You check each line, then publish. With {pro}.",
  },
  breadcrumb: "Breadcrumb",
  home: "Home",
  crumb: "GitHub to portfolio",
  eyebrow: "For developers · {pro}",
  title: "Turn your GitHub",
  titleEm: "into a portfolio site.",
  intro:
    "Connect your GitHub account and Otto reads your public repos and merged pull requests. Pick the work you're proud of, Otto drafts a project line for each, and you check every line before it goes on your page.",
  action: "Start with my GitHub",
  seePlan: "See what {pro} includes",
  plan: "Portfolios and GitHub project drafts come with {pro} ({price} a month) and {max}.",
  trial: "{headline} for {price}.",
  reads: {
    title: "What Otto does with your GitHub",
    items: {
      own: {
        title: "Reads only the account you connect",
        text: "You sign in to GitHub once to connect it. Otto never looks up an account by name, so nobody can put your work on their page.",
      },
      public: {
        title: "Public work only",
        text: "Public repos you own (not forks) and your merged pull requests. Otto never posts anything to GitHub.",
      },
      drafts: {
        title: "Drafts you check",
        text: "Pick up to {repos} repos and {pulls} pull requests at a time. Otto drafts project lines from each repo's README, topics and languages. You keep the projects you want, then edit their lines once they're added.",
      },
      numbers: {
        title: "Your GitHub numbers, if you want them",
        text: "Stars, public repos, followers and top languages from the connected account. Hide them any time.",
      },
      hosted: {
        title: "Hosted at your own link",
        text: "Nothing to set up and no domain to buy. Nothing goes live until you publish.",
      },
    },
  },
  designs: {
    title: "{shown} of the {count} designs",
    intro:
      "The top of each design, with sample content. Yours fills in from your resume and your GitHub, and you can switch designs any time.",
    alt: "The top of the {name} portfolio design, with sample content",
    items: {
      paper:
        "Drawn by hand, with inked cards and wavy underlines. With GitHub connected, your public repos get a section of their own, with their stars.",
      reel: "A huge rotating title over a 3D sphere, then each project in a device frame.",
    },
  },
  steps: {
    title: "How it works",
    items: {
      resume: {
        title: "Sign in and pick a resume",
        text: "Your portfolio is built from a resume, so start from yours: upload it or start a new one.",
      },
      design: {
        title: "Pick a design",
        text: "Every design uses the same content, so you can switch any time.",
      },
      connect: {
        title: "Connect GitHub",
        text: "Sign in to GitHub once from your portfolio page. Otto only reads public data.",
      },
      add: {
        title: "Add projects from GitHub",
        text: "Pick repos and pull requests, check Otto's draft lines and keep the ones you like.",
      },
      publish: {
        title: "Publish",
        text: "Your page goes live at your own link when you say so.",
      },
    },
  },
  faq: {
    title: "Questions",
    drafts: { one: "{count} GitHub project draft", other: "{count} GitHub project drafts" },
    planTrial: "The {days}-day trial includes {trialDrafts}.",
    items: {
      plan: {
        question: "Do I need {pro}?",
        answer:
          "Yes. Portfolios come with {pro} and {max}, hosting included. {pro} is {price} a month and includes {proDrafts} a month, and {max} includes {maxDrafts}.",
      },
      username: {
        question: "Can I try it with any GitHub username?",
        answer:
          "No. Otto only reads a GitHub account you've connected by signing in to it, so there's no lookup by name and nobody can turn your repos into their page.",
      },
      private: {
        question: "Does Otto see my private repos?",
        answer:
          "No. It reads public repos you own and your merged pull requests, and it never posts anything to GitHub.",
      },
      edit: {
        question: "Can I change what Otto drafts?",
        answer:
          "Yes. You check every line before it's added, and you can edit, reorder or hide projects later.",
      },
      disconnect: {
        question: "Can I disconnect GitHub?",
        answer:
          "Yes, any time, from the GitHub card on your portfolio page. Your GitHub numbers then come off your page.",
      },
    },
  },
  closing: {
    title: "Your code, on a page of its own.",
    art: "Otto the otter, waving",
  },
} as const;
