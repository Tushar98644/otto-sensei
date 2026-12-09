// The public startup jobs pages (/startup-jobs and its facets) and the company pages (/companies).
export default {
  crumb: "Startup jobs",
  companiesCrumb: "Companies",
  families: {
    engineering: "Engineering",
    data: "Data and AI",
    design: "Design",
    product: "Product",
    marketing: "Marketing",
    sales: "Sales",
    support: "Customer support",
    operations: "Operations",
    people: "People and recruiting",
    finance: "Finance",
    legal: "Legal",
  },
  meta: {
    hubTitle: "Startup jobs: open roles at startups, checked daily",
    hubDescription: {
      one: "{count} open job at a startup, from the startup's own job board and checked every day. Browse by role, city, remote and Y Combinator, then apply on the original post.",
      other:
        "{count} open jobs at startups, from each startup's own job board and checked every day. Browse by role, city, remote and Y Combinator, then apply on the original post.",
    },
    hubDescriptionNone:
      "Open jobs at startups, from each startup's own job board and checked every day. Browse by role, city, remote and Y Combinator, then apply on the original post.",
    facetDescription: {
      one: "{title}: {count} open job right now, from startups' own job boards and checked every day. See which startups are hiring and apply on the original post.",
      other:
        "{title}: {count} open jobs right now, from startups' own job boards and checked every day. See which startups are hiring and apply on the original post.",
    },
    companiesTitle: "Companies hiring now, and how they hire",
    companiesDescription: {
      one: "{count} company with open jobs on its own careers page, startups first. See which hiring system each one uses, where its jobs are and how to apply.",
      other:
        "{count} companies with open jobs on their own careers pages, startups first. See which hiring system each one uses, where its jobs are and how to apply.",
    },
    companyTitle: "{company} jobs and how to apply",
    companyDescription: {
      one: "{count} open job at {company}, from its own careers page and checked every day. Where the jobs are, which hiring system it uses and how to apply.",
      other:
        "{count} open jobs at {company}, from its own careers page and checked every day. Where the jobs are, which hiring system it uses and how to apply.",
    },
  },
  titles: {
    family: "{family} jobs at startups",
    city: "Startup jobs in {city}",
    remote: "Remote startup jobs",
    yc: "Jobs at Y Combinator startups",
  },
  hub: {
    eyebrow: "Startup jobs",
    title: "Jobs at startups,",
    titleEm: "from their own job boards",
    intro: {
      one: "{count} open job at a startup, read every day from the startup's own job board.",
      other: "{count} open jobs at startups, read every day from each startup's own job board.",
    },
    introNone: "Open jobs at startups, read every day from each startup's own job board.",
    introTail: "Every job links to its original post, where you apply.",
    newest: "Newest startup jobs",
    byRole: "Startup jobs by role",
    byCity: "Startup jobs by city",
    more: "Remote and Y Combinator",
    topCompanies: "Startups hiring the most",
    allCompanies: "See every company hiring",
  },
  facet: {
    intros: {
      family: "Open {family} roles at startups, read every day from each startup's own job board.",
      city: "Open jobs at startups in {city}, read every day from each startup's own job board.",
      remote: "Remote jobs at startups, read every day from each startup's own job board.",
      yc: "Open jobs at startups from Y Combinator, read every day from each startup's own job board.",
    },
    newest: "Newest jobs",
    roles: "By role",
    cities: "Where these jobs are",
    companies: "Startups hiring the most",
    others: "More startup jobs",
    few: "Only a few jobs match right now. New ones come in every day.",
    seeAll: "See all startup jobs",
  },
  // Each kind of work inside a sentence: "Open data and AI roles at startups".
  familyWords: {
    engineering: "engineering",
    data: "data and AI",
    design: "design",
    product: "product",
    marketing: "marketing",
    sales: "sales",
    support: "customer support",
    operations: "operations",
    people: "people and recruiting",
    finance: "finance",
    legal: "legal",
  },
  stats: {
    label: "At a glance",
    jobs: "Open jobs",
    companies: "Companies hiring",
    remote: "Remote",
    yc: "At YC startups",
    hybrid: "Hybrid",
    city: "Main city",
    none: "None",
    share: "{percent}%",
  },
  card: {
    remote: "Remote",
    yc: "YC {batch}",
    posted: "Posted {date}",
    via: "via {source}",
    newTab: "(opens the original post in a new tab)",
    count: {
      one: "{count} open job",
      other: "{count} open jobs",
    },
  },
  companies: {
    eyebrow: "Companies hiring",
    title: "Companies hiring now,",
    titleEm: "and how they hire",
    intro: {
      one: "{count} company has open jobs on its own careers page, read every day.",
      other: "{count} companies have open jobs on their own careers pages, read every day.",
    },
    introNone: "Companies with open jobs on their own careers pages, read every day.",
    introTail:
      "Each page says which hiring system the company uses, where its jobs are and how to apply.",
    startups: "Startups hiring now",
    most: "Most open jobs",
    systems: "By hiring system",
    systemCount: {
      one: "{count} company",
      other: "{count} companies",
    },
    columns: {
      company: "Company",
      jobs: "Open jobs",
      city: "Main city",
      system: "Hiring system",
    },
  },
  company: {
    eyebrow: "Company",
    eyebrowStartup: "Startup",
    eyebrowYc: "Y Combinator {batch}",
    title: "{company} jobs",
    intro: {
      one: "{count} open job at {company}, read every day from its own careers page.",
      other: "{count} open jobs at {company}, read every day from its own careers page.",
    },
    applyTitle: "How to apply to {company} jobs",
    applySystem: "{company} takes applications through {system}, its hiring system.",
    applyFeed: "{company}'s jobs here come from {system}, a remote job board.",
    applyRemote:
      "{remote}% of its open jobs are remote and {hybrid}% are hybrid; the rest are on site.",
    applyOnSite: "Its open jobs are on site; none say remote or hybrid.",
    applyCity: "Most of them are in {city}.",
    applySteps:
      "Open a job below to read the whole post and apply on {company}'s own page. Before you send your resume, <link>compare it with the post</link> so the skills it asks for are easy to find.",
    systemGuide: "How {system} reads your resume",
    careers: "Every opening on {company}'s careers page",
    jobs: "Open jobs at {company}",
    roles: "By role",
    cities: "Where the jobs are",
    moreJobs: {
      one: "The newest {shown} of {count} open job. See them all on the careers page.",
      other: "The newest {shown} of {count} open jobs. See them all on the careers page.",
    },
    none: "No open jobs right now. New ones come in every day.",
  },
  related: {
    title: "Keep looking",
    startupJobs: {
      title: "Startup jobs",
      text: "The newest jobs at startups, by role, city, remote and Y Combinator.",
    },
    companies: {
      title: "Companies hiring now",
      text: "Every company with open jobs, the hiring system it uses and where its jobs are.",
    },
    ats: {
      title: "ATS guides",
      text: "How Greenhouse, Lever, Ashby, Workday and other hiring systems read your resume.",
    },
    jobMatch: {
      title: "Job match check",
      text: "Compare your resume with a job post before you apply. Free, no card.",
    },
  },
  about: {
    title: "Where these jobs come from",
    text: "Otto reads each company's own job board every day, on systems such as Greenhouse, Lever and Ashby, and lists the openings it finds there. Jobs first posted more than 90 days ago and general applications are left out, and a job posted in several cities shows once.",
  },
  unavailable: "The job list isn't available right now. Try again in a few minutes.",
} as const;
