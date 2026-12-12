// Your week with Otto: the Home card, the slides, the saved image and the bell note (src/components/recap, src/lib/recap).
export default {
  title: "Your week with Otto",
  // The card's tab and the quiet slide; the comma form is the name a screen reader hears.
  titleWeek: "Your week with Otto · {week}",
  titleWeekSpoken: "Your week with Otto, {week}",
  // A week's headline counts, shared by the bell, the Home card and the slides (src/lib/recap/summary.ts).
  facts: {
    applications: { one: "{count} application", other: "{count} applications" },
    offers: { one: "{count} offer", other: "{count} offers" },
    interviews: { one: "{count} interview", other: "{count} interviews" },
    tailored: { one: "{count} tailored version", other: "{count} tailored versions" },
    letters: { one: "{count} letter", other: "{count} letters" },
    days: { one: "{count} day with Otto", other: "{count} days with Otto" },
  },
  // Two or three counts in a row.
  list: { two: "{first} and {second}", three: "{first}, {second} and {third}" },
  summary: {
    facts: "{facts}.",
    quiet: "A quiet week, and one small idea for this one.",
    empty: "A few slides about your week.",
  },
  // The bell note, written once when the week is built.
  ready: { title: "Your week with Otto is ready", body: "{week}: {summary}" },
  compare: {
    more: "{count} more than last week",
    same: "The same as last week",
    last: "Last week: {fact}",
  },
  // Under a large number, so the count isn't in the words.
  effort: {
    applications: { one: "application sent", other: "applications sent" },
    tailored: { one: "tailored version", other: "tailored versions" },
    letters: { one: "cover letter written", other: "cover letters written" },
    messages: { one: "answer or message written", other: "answers and messages written" },
    preps: { one: "interview prepped", other: "interviews prepped" },
  },
  // A move's path, by its status names: "Figma: Applied to Interviewing".
  move: "{company}: {journey}",
  journey: "{from} to {to}",
  card: {
    quiet: "Quiet",
    open: "Open your week",
    earlier: "Earlier weeks",
    quietWeek: "A quiet week",
    cantOpen: "Couldn't open that week",
    tryAgain: "Please try again.",
  },
  story: {
    previous: "Previous slide",
    next: "Next slide",
    // The kind of thing each page is, read out with its name.
    role: "slide",
    // A slide's name for a screen reader, then what it hears when the page turns.
    slide: "{at} of {count}: {tab}",
    announce: "{at} of {count}. {text}",
    end: "That's your week.",
    touchHint: "Tap or swipe to turn the page",
    keyHint: "Press → or Space for the next page",
    save: "Save as image",
    done: "Done",
  },
  tabs: {
    opening: "Your week",
    effort: "The work",
    momentum: "Replies",
    attention: "Who looked",
    working: "What's working",
    jobs: "Jobs",
    days: "Your days",
    next: "Next week",
    quiet: "Your week",
  },
  opening: {
    lead: "{summary} Here's how it went, page by page.",
    see: "See your week",
    later: "See it later",
  },
  momentum: {
    good: "{good} this week.",
    heard: {
      one: "You heard back from {count} company.",
      other: "You heard back from {count} companies.",
    },
    heardWith: {
      one: "You heard back from {count} company, with {good}.",
      other: "You heard back from {count} companies, with {good}.",
    },
  },
  // Under the number of views; "total" when there's no earlier count to start from.
  views: {
    shareTotal: {
      one: "time your resume link has been opened",
      other: "times your resume link has been opened",
    },
    share: { one: "time your resume was opened", other: "times your resume was opened" },
    portfolioTotal: {
      one: "view on your portfolio so far",
      other: "views on your portfolio so far",
    },
    portfolio: { one: "view on your portfolio", other: "views on your portfolio" },
    sinceStart: "Since it went live",
    since: "Since {date}",
    note: "Counted without you, link previews or search engines.",
  },
  working: {
    eyebrow: "From your own applications",
    note: "Otto only says which does better once there are enough to tell.",
  },
  jobs: {
    matches: { one: "new match posted this week", other: "new matches posted this week" },
    saved: { one: "job saved", other: "jobs saved" },
    best: "Your best match",
    savedToo: {
      one: "You saved {count} job to come back to.",
      other: "You saved {count} jobs to come back to.",
    },
  },
  days: {
    label: { one: "day with Otto. {line}", other: "days with Otto. {line}" },
    every: "Every single day.",
    most: "Most of the week.",
    steady: "A steady week.",
    few: "Every visit moves it along.",
    // A weekday in the row of seven, for a screen reader.
    on: "{day}: with Otto",
    off: "{day}: a day off",
  },
  next: { title: { one: "One thing to do next.", other: "{count} things to do next." } },
  steps: {
    prep: { title: "Your {company} interview", detail: "It's on {day}.", cta: "Open" },
    followUp: {
      title: "Follow up with {company}",
      detail: "A short, friendly note keeps you on their list.",
      cta: "Open",
    },
    tailor: {
      title: "Tailor for {company}",
      detail: "{title}, still waiting in your saved jobs.",
      detailBlank: "A job you saved.",
      cta: "Tailor",
    },
    jobs: {
      title: "Pick a job to apply to",
      detail: "Your closest matches are waiting on the Jobs tab.",
      cta: "Open Jobs",
    },
    log: {
      title: "Polish one line of your resume",
      detail: "Otto marks the lines worth fixing first.",
      cta: "Open Resumes",
    },
    upload: {
      title: "Add your resume",
      detail: "Otto reads it and shows what to fix first.",
      cta: "Upload",
    },
  },
  quiet: {
    title: "A quiet week.",
    body: "Weeks like this happen, and your resumes and jobs are right where you left them.",
    step: "When you're ready, here's one small step.",
  },
  // What a screen reader hears for each slide (src/components/recap/slides.ts).
  spoken: {
    opening: "Your week with Otto, {week}. {summary}",
    counted: "{count} {label}",
    shareTotal: {
      one: "Your resume link has been opened {count} time so far.",
      other: "Your resume link has been opened {count} times so far.",
    },
    share: {
      one: "Your resume was opened {count} time.",
      other: "Your resume was opened {count} times.",
    },
    portfolioTotal: {
      one: "Your portfolio has {count} view so far.",
      other: "Your portfolio has {count} views so far.",
    },
    portfolio: {
      one: "Your portfolio got {count} view.",
      other: "Your portfolio got {count} views.",
    },
    matches: { one: "{count} new match this week.", other: "{count} new matches this week." },
    best: "Best match: {title} at {company}.",
    saved: { one: "You saved {count} job.", other: "You saved {count} jobs." },
    days: {
      one: "{count} day with Otto this week.",
      other: "{count} days with Otto this week.",
    },
    next: "For next week: {steps}.",
    quiet: "A quiet week, {week}. Weeks like this happen.",
    quietIdea: "One idea for this week: {step}.",
  },
  // The picture of the week, made in the browser (recap-image-panel.tsx, save-image.ts).
  image: {
    preview: "Preview of the image",
    title: "Save your week as an image",
    failed: "This browser couldn't draw the image.",
    about: "1080 × 1920, made here in your browser. Only numbers unless you add names.",
    names: "Include names",
    back: "Back",
    download: "Download image",
    // Drawn into the picture: each label sits under its number.
    madeWith: "Made with {brand}",
    best: "Best match: {title}, {company}",
    stats: {
      letters: { one: "cover letter", other: "cover letters" },
      interviews: { one: "interview", other: "interviews" },
      offers: { one: "offer", other: "offers" },
      days: { one: "day with Otto", other: "days with Otto" },
      matches: { one: "new match", other: "new matches" },
      opens: { one: "resume open", other: "resume opens" },
      views: { one: "portfolio view", other: "portfolio views" },
    },
  },
} as const;
