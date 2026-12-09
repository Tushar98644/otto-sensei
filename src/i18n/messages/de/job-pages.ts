import type { Messages } from "..";
import type { Translation } from "../../types";

// Die öffentlichen Seiten mit Startup-Jobs (/startup-jobs) und Unternehmen (/companies), auf Deutsch.
export default {
  crumb: "Startup-Jobs",
  companiesCrumb: "Unternehmen",
  families: {
    engineering: "Technik und Entwicklung",
    data: "Daten und KI",
    design: "Design",
    product: "Produkt",
    marketing: "Marketing",
    sales: "Vertrieb",
    support: "Kundensupport",
    operations: "Betrieb",
    people: "Personal und Recruiting",
    finance: "Finanzen",
    legal: "Recht",
  },
  meta: {
    hubTitle: "Startup-Jobs: offene Stellen bei Startups, täglich geprüft",
    hubDescription: {
      one: "{count} offene Stelle bei einem Startup, von der eigenen Jobseite des Startups und täglich geprüft. Stöbere nach Bereich, Stadt, Remote und Y Combinator und bewirb dich in der Originalanzeige.",
      other:
        "{count} offene Stellen bei Startups, von der Jobseite jedes Startups und täglich geprüft. Stöbere nach Bereich, Stadt, Remote und Y Combinator und bewirb dich in der Originalanzeige.",
    },
    hubDescriptionNone:
      "Offene Stellen bei Startups, von der Jobseite jedes Startups und täglich geprüft. Stöbere nach Bereich, Stadt, Remote und Y Combinator und bewirb dich in der Originalanzeige.",
    facetDescription: {
      one: "{title}: {count} offene Stelle, von den Jobseiten der Startups und täglich geprüft. Sieh, welche Startups einstellen, und bewirb dich in der Originalanzeige.",
      other:
        "{title}: {count} offene Stellen, von den Jobseiten der Startups und täglich geprüft. Sieh, welche Startups einstellen, und bewirb dich in der Originalanzeige.",
    },
    companiesTitle: "Unternehmen, die jetzt einstellen, und wie sie einstellen",
    companiesDescription: {
      one: "{count} Unternehmen mit offenen Stellen auf der eigenen Karriereseite, Startups zuerst. Sieh, welches Bewerbersystem es nutzt, wo die Stellen sind und wie du dich bewirbst.",
      other:
        "{count} Unternehmen mit offenen Stellen auf der eigenen Karriereseite, Startups zuerst. Sieh, welches Bewerbersystem jedes nutzt, wo die Stellen sind und wie du dich bewirbst.",
    },
    companyTitle: "Jobs bei {company} und wie du dich bewirbst",
    companyDescription: {
      one: "{count} offene Stelle bei {company}, von der eigenen Karriereseite und täglich geprüft. Wo die Stellen sind, welches Bewerbersystem es nutzt und wie du dich bewirbst.",
      other:
        "{count} offene Stellen bei {company}, von der eigenen Karriereseite und täglich geprüft. Wo die Stellen sind, welches Bewerbersystem es nutzt und wie du dich bewirbst.",
    },
  },
  titles: {
    family: "Startup-Jobs: {family}",
    city: "Startup-Jobs in {city}",
    remote: "Remote-Jobs bei Startups",
    yc: "Jobs bei Y-Combinator-Startups",
  },
  hub: {
    eyebrow: "Startup-Jobs",
    title: "Jobs bei Startups,",
    titleEm: "direkt von ihren eigenen Jobseiten",
    intro: {
      one: "{count} offene Stelle bei einem Startup, täglich von der eigenen Jobseite des Startups gelesen.",
      other:
        "{count} offene Stellen bei Startups, täglich von der Jobseite jedes Startups gelesen.",
    },
    introNone: "Offene Stellen bei Startups, täglich von der Jobseite jedes Startups gelesen.",
    introTail: "Jede Stelle führt zur Originalanzeige, wo du dich bewirbst.",
    newest: "Die neuesten Startup-Jobs",
    byRole: "Startup-Jobs nach Bereich",
    byCity: "Startup-Jobs nach Stadt",
    more: "Remote und Y Combinator",
    topCompanies: "Startups mit den meisten Stellen",
    allCompanies: "Alle Unternehmen, die einstellen",
  },
  facet: {
    intros: {
      family:
        "Offene Stellen im Bereich {family} bei Startups, täglich von der Jobseite jedes Startups gelesen.",
      city: "Offene Stellen bei Startups in {city}, täglich von der Jobseite jedes Startups gelesen.",
      remote: "Remote-Stellen bei Startups, täglich von der Jobseite jedes Startups gelesen.",
      yc: "Offene Stellen bei Startups aus Y Combinator, täglich von der Jobseite jedes Startups gelesen.",
    },
    newest: "Die neuesten Stellen",
    roles: "Nach Bereich",
    cities: "Wo diese Stellen sind",
    companies: "Startups mit den meisten Stellen",
    others: "Mehr Startup-Jobs",
    few: "Gerade passen nur wenige Stellen. Jeden Tag kommen neue dazu.",
    seeAll: "Alle Startup-Jobs ansehen",
  },
  familyWords: {
    engineering: "Technik und Entwicklung",
    data: "Daten und KI",
    design: "Design",
    product: "Produkt",
    marketing: "Marketing",
    sales: "Vertrieb",
    support: "Kundensupport",
    operations: "Betrieb",
    people: "Personal und Recruiting",
    finance: "Finanzen",
    legal: "Recht",
  },
  stats: {
    label: "Auf einen Blick",
    jobs: "Offene Stellen",
    companies: "Unternehmen, die einstellen",
    remote: "Remote",
    yc: "Bei YC-Startups",
    hybrid: "Hybrid",
    city: "Wichtigste Stadt",
    none: "Keine",
    share: "{percent} %",
  },
  card: {
    remote: "Remote",
    yc: "YC {batch}",
    posted: "Veröffentlicht am {date}",
    via: "über {source}",
    newTab: "(öffnet die Originalanzeige in einem neuen Tab)",
    count: {
      one: "{count} offene Stelle",
      other: "{count} offene Stellen",
    },
  },
  companies: {
    eyebrow: "Unternehmen, die einstellen",
    title: "Unternehmen, die jetzt einstellen,",
    titleEm: "und wie sie einstellen",
    intro: {
      one: "{count} Unternehmen hat offene Stellen auf der eigenen Karriereseite, täglich gelesen.",
      other:
        "{count} Unternehmen haben offene Stellen auf ihren eigenen Karriereseiten, täglich gelesen.",
    },
    introNone: "Unternehmen mit offenen Stellen auf ihren eigenen Karriereseiten, täglich gelesen.",
    introTail:
      "Jede Seite zeigt, welches Bewerbersystem das Unternehmen nutzt, wo die Stellen sind und wie du dich bewirbst.",
    startups: "Startups, die jetzt einstellen",
    most: "Die meisten offenen Stellen",
    systems: "Nach Bewerbersystem",
    systemCount: {
      one: "{count} Unternehmen",
      other: "{count} Unternehmen",
    },
    columns: {
      company: "Unternehmen",
      jobs: "Offene Stellen",
      city: "Wichtigste Stadt",
      system: "Bewerbersystem",
    },
  },
  company: {
    eyebrow: "Unternehmen",
    eyebrowStartup: "Startup",
    eyebrowYc: "Y Combinator {batch}",
    title: "Jobs bei {company}",
    intro: {
      one: "{count} offene Stelle bei {company}, täglich von der eigenen Karriereseite gelesen.",
      other: "{count} offene Stellen bei {company}, täglich von der eigenen Karriereseite gelesen.",
    },
    applyTitle: "So bewirbst du dich bei {company}",
    applySystem: "{company} nimmt Bewerbungen über {system} an, sein Bewerbersystem.",
    applyFeed:
      "Die Stellen von {company} hier kommen von {system}, einer Jobbörse für Remote-Arbeit.",
    applyRemote:
      "{remote} % der offenen Stellen sind remote und {hybrid} % hybrid; die übrigen sind vor Ort.",
    applyOnSite: "Die offenen Stellen sind vor Ort; keine nennt remote oder hybrid.",
    applyCity: "Die meisten sind in {city}.",
    applySteps:
      "Öffne unten eine Stelle, um die ganze Anzeige zu lesen und dich auf der Seite von {company} zu bewerben. Bevor du deinen Lebenslauf schickst, <link>vergleiche ihn mit der Anzeige</link>, damit die gefragten Fähigkeiten leicht zu finden sind.",
    systemGuide: "Wie {system} deinen Lebenslauf liest",
    careers: "Alle Stellen auf der Karriereseite von {company}",
    jobs: "Offene Stellen bei {company}",
    roles: "Nach Bereich",
    cities: "Wo die Stellen sind",
    moreJobs: {
      one: "Die neuesten {shown} von {count} offenen Stelle. Alle findest du auf der Karriereseite.",
      other:
        "Die neuesten {shown} von {count} offenen Stellen. Alle findest du auf der Karriereseite.",
    },
    none: "Gerade keine offenen Stellen. Jeden Tag kommen neue dazu.",
  },
  related: {
    title: "Weiter suchen",
    startupJobs: {
      title: "Startup-Jobs",
      text: "Die neuesten Stellen bei Startups, nach Bereich, Stadt, Remote und Y Combinator.",
    },
    companies: {
      title: "Unternehmen, die jetzt einstellen",
      text: "Jedes Unternehmen mit offenen Stellen, sein Bewerbersystem und wo seine Stellen sind.",
    },
    ats: {
      title: "ATS-Ratgeber",
      text: "Wie Greenhouse, Lever, Ashby, Workday und andere Bewerbersysteme deinen Lebenslauf lesen.",
    },
    jobMatch: {
      title: "Job-Match-Check",
      text: "Vergleiche deinen Lebenslauf mit einer Anzeige, bevor du dich bewirbst. Kostenlos, ohne Karte.",
    },
  },
  about: {
    title: "Woher diese Stellen kommen",
    text: "Otto liest jeden Tag die Jobseite jedes Unternehmens, auf Systemen wie Greenhouse, Lever und Ashby, und listet die Stellen, die er dort findet. Stellen, die vor mehr als 90 Tagen veröffentlicht wurden, und Initiativbewerbungen bleiben draußen, und eine Stelle in mehreren Städten erscheint nur einmal.",
  },
  unavailable:
    "Die Stellenliste ist gerade nicht verfügbar. Versuch es in ein paar Minuten noch einmal.",
} satisfies Translation<Messages["jobPages"]>;
