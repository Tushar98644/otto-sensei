import type { Messages } from "..";
import type { Translation } from "../../types";

// The home page's hero, product window, floating cards, open-jobs strip and Works-with marquee, in German.
export default {
  announce: {
    tag: "Neu",
    text: "<b>Heute</b> · deine nächsten Schritte auf einen Blick",
  },
  title: { line1: "Deine ganze Jobsuche,", line2: "an einem Ort." },
  sub: "Otto prüft deinen Lebenslauf, sortiert Jobs für dich und entwirft jeden nächsten Schritt. <b>Du siehst alles durch, dann sendest du.</b>",
  cta: {
    check: "Lebenslauf prüfen",
    continueWith: "Weiter mit {title}",
    sample: "Einen Beispieltag ansehen",
  },
  assure: {
    card: "Keine Karte nötig",
    submit: "Auf Absenden drückst immer du",
    deleted: "Deine Datei wird gelesen, dann gelöscht",
  },
  tabs: {
    label: "Otto bei der Arbeit sehen",
    long: {
      home: "Start",
      check: "Lebenslauf-Check",
      jobs: "Jobs",
      chrome: "Otto für Chrome",
    },
    short: {
      home: "Start",
      check: "Lebenslauf",
      jobs: "Jobs",
      chrome: "Chrome",
    },
  },
  sample: {
    data: "Beispieldaten",
    tag: "Beispiel",
    site: "Beispielseite",
    form: "Beispielformular",
  },
  // The app's own sidebar words (dashboard nav), so the sample screens match the app.
  app: {
    newResume: "Neuer Lebenslauf",
    nav: {
      home: "Start",
      resumes: "Lebensläufe",
      jobs: "Jobs",
      applications: "Bewerbungen",
      letters: "Anschreiben",
      interview: "Interviews",
      portfolio: "Portfolio",
      careerLog: "Karrieretagebuch",
    },
  },
  jobs: {
    northwind: {
      title: "Senior-Produktdesigner",
      place: "London · Hybrid",
      why: "Verlangt Designsysteme, wie deine letzte Stelle.",
    },
    fabrikam: {
      title: "Produktdesigner, Zahlungen",
      place: "Remote (GB)",
      why: "Dieselbe Art von Rolle wie deine.",
    },
    tailspin: {
      title: "UX-Designer, Wachstum",
      place: "London · Vor Ort",
      why: "Sucht Nutzerforschung, die dein Lebenslauf zeigt.",
    },
  },
  match: {
    strong: "Starker Treffer",
    good: "Guter Treffer",
  },
  home: {
    sr: "Beispiel für Ottos Startseite: ein Willkommen zurück, der nächste Schritt (Vorbereitung auf das heutige Interview bei Woodgrove) und drei Werkzeuge: Lebenslauf prüfen, auf eine Stelle anpassen und ein Format wählen.",
    meta: "3 Lebensläufe",
    title: "Willkommen zurück",
    phrase:
      "Mach weiter, wo du aufgehört hast, oder passe einen Lebenslauf an eine neue Stelle an.",
    upNext: "Als Nächstes",
    when: "Heute · 14:30",
    step: "Bereite dich auf dein Interview bei {company} vor",
    role: "Produktdesigner",
    start: "Vorbereitung starten",
    month: "Dez",
    weekday: "Dienstag",
    tools: {
      check: {
        tab: "Recruiter-Ansicht",
        title: "Lebenslauf prüfen",
      },
      tailor: {
        tab: "Anpassen",
        title: "Auf eine Stelle anpassen",
      },
      formats: {
        tab: "Formate",
        title: "Format wählen",
      },
    },
  },
  check: {
    sr: "Beispiel für einen Lebenslauf-Check in Otto: Bewerbungssoftware liest Name, Berufserfahrung und Jobtitel, aber nicht die Kenntnisse in einer Tabelle, und die Daten mischen zwei Formate. Zwei Dinge zuerst korrigieren.",
    title: "Lebenslauf-Check",
    fix: "Beheben",
    steps: {
      upload: "Hochladen",
      review: "Recruiter-Ansicht",
      fix: "Zeilen korrigieren",
      tailor: "Anpassen",
      download: "Herunterladen",
    },
    stepOf: "Schritt 2 von 5",
    read: "gelesen: 1 Seite, 212 Wörter",
    says: "Bewerbungssoftware liest das meiste. Ein Recruiter würde zuerst 2 Punkte bemerken.",
    toFix: "2 Punkte zu korrigieren",
    passed: "11 Dateiprüfungen bestanden",
    first: {
      title: "Zuerst korrigieren",
      note: "Die wenigen Dinge, die du vor allem anderen ändern solltest.",
      skills: {
        title: "Deine Kenntnisse stehen in einer Tabelle",
        detail:
          "Bewerbungssoftware überspringt Tabellen. Schreib deine Kenntnisse als einfache Liste.",
      },
      dates: {
        title: "Deine Daten mischen zwei Formate",
        detail: "Wähl ein Format, etwa März 2023, und nutze es überall.",
      },
      show: "Zeile zeigen",
    },
    notices: {
      title: "Was einem Recruiter auffällt",
      line: "1 Zeile sagt nicht, was sich geändert hat",
    },
    reads: {
      title: "Was das Bewerbermanagementsystem liest",
      meta: "PDF · 1 Seite · 212 Wörter",
      contact: "{email} · London",
      work: "Berufserfahrung",
      role: "Produktdesigner, Tailspin · 2021 – heute",
      line: "Checkout-Seite mit dem Zahlungsteam neu gestaltet.",
    },
    fields: {
      work: {
        label: "Berufserfahrung",
        value: "4 Stellen",
      },
      dates: {
        label: "Daten",
        value: "2 Formate gemischt",
        short: "2 Formate",
      },
      skills: {
        label: "Kenntnisse",
        value: "In einer Tabelle, nicht gelesen",
        short: "Nicht gelesen",
      },
    },
  },
  jobsView: {
    sr: "Beispiel für Ottos Jobseite: Jobs, sortiert für den Lebenslauf, jeweils mit dem Grund, warum sie passen, als Liste neben einer Karte.",
    eyebrow: "Deine Treffer",
    open: "{count} offene Jobs",
    updated: "aktualisiert am {date}",
    ranked: "Für deinen Lebenslauf sortiert",
    title: "Jobs",
    lede: "Offene Stellen von Karriereseiten der Firmen, sortiert danach, wie gut jede zu deinem Lebenslauf passt.",
    list: "Liste",
    map: "Karte",
    found: "<b>Ich habe 6 Jobs gefunden, die zu deinem Lebenslauf passen.</b> 6 sind heute neu.",
    looking: "Du suchst:",
    chips: {
      level: "Senior",
      field: "Produktdesigner",
      place: "London oder remote",
    },
    tailor: "Lebenslauf anpassen",
    save: "Speichern",
  },
  chrome: {
    sr: "Beispiel für ein Bewerbungsformular auf {site}, das Otto für Chrome aus einem angepassten Lebenslauf und gespeicherten Antworten ausfüllt. Die Visumsfrage wartet auf dich, und Otto drückt nie auf Absenden.",
    nav: { careers: "Karriere", teams: "Teams", life: "Leben bei {company}" },
    kicker: "Design · London · Hybrid",
    apply: "Jetzt bewerben",
    fields: {
      name: "Vollständiger Name",
      email: "E-Mail",
      resume: "Lebenslauf",
      visa: "Brauchst du ein Visum, um im Vereinigten Königreich zu arbeiten?",
      select: "Auswählen…",
      why: "Warum möchtest du hier arbeiten?",
    },
    needs: "Braucht dich",
    answer:
      "Bei meiner Checkout-Arbeit bei {before} ging es um Designsysteme, die mitwachsen, und genau dafür stellt {company} ein",
    fromSaved: "Aus deinen gespeicherten Antworten",
    submit: "Bewerbung absenden",
    onlyYou: "Das drückst nur du",
    filling: "<b>Otto füllt dieses Formular aus.</b> Prüfe jede Antwort, bevor du absendest.",
    steps: {
      contact: "Kontaktdaten",
      resume: "Angepasster Lebenslauf",
      links: "Links",
      answers: "Gespeicherte Antworten",
      visa: "Visumsfrage",
      review: "Deine Prüfung",
    },
    never: "<b>Otto drückt nie auf Absenden.</b> Hier hält es an und wartet auf dich.",
  },
  phone: {
    home: {
      sr: "Beispiel für Ottos Startseite: ein Willkommen zurück und der nächste Schritt, die Vorbereitung auf das heutige Interview bei Woodgrove.",
    },
    check: {
      sr: "Beispiel für einen Lebenslauf-Check in Otto: Kenntnisse in einer Tabelle werden nicht gelesen und die Daten mischen zwei Formate, also sind das die zwei Dinge, die du zuerst korrigierst.",
    },
    jobs: {
      sr: "Beispiel für Ottos Jobseite: Jobs, sortiert für den Lebenslauf, jeweils mit dem Grund, warum sie passen.",
    },
    chrome: {
      sr: "Beispiel für ein Bewerbungsformular auf {site}, das Otto für Chrome ausfüllt. Die Visumsfrage wartet auf dich, und auf Absenden drückst nur du.",
      lede: "<b>Von Otto ausgefüllt.</b> Auf Absenden drückst nur du.",
      why: "Warum {company}",
      saved: "Gespeicherte Antwort",
    },
  },
  cards: {
    toFix: "<b>2 Dinge</b> zu beheben",
    moved: "{company} ist jetzt bei Interview",
    fromEmail: "Beispiel · aus deinen E-Mails",
  },
  proof: {
    region: "Offene Jobs und wo Otto arbeitet",
    label: "Offene Jobs, die Otto für dich sortieren kann",
    count: "{count} offene Jobs",
    source: "Aus unserer Jobliste",
    updated: "· aktualisiert am {date}",
    worksWith: "Funktioniert mit",
    fillsOn: "Füllt Formulare aus auf",
    findFrom: "Jobs finden aus",
  },
  promises: {
    submit: {
      title: "Du drückst auf Absenden.",
      text: "Otto füllt Formulare aus und entwirft Nachrichten. Nichts geht raus, bevor du es sendest.",
    },
    deleted: {
      title: "Gelesen, dann gelöscht.",
      text: "Der kostenlose Check liest deine Datei und löscht sie dann.",
    },
    numbers: {
      title: "Keine erfundenen Zahlen.",
      text: "Braucht eine Zeile eine Zahl, fragt Otto dich nach der echten.",
    },
  },
  marquee: {
    lead: {
      sites: "Otto arbeitet auf <b>den Jobseiten, die du schon nutzt</b>",
      apps: "und in <b>den KI-Apps, mit denen du chattest</b>.",
    },
    label: "Seiten und Apps, mit denen Otto funktioniert",
    kinds: {
      fills: "Füllt Formulare",
      inside: "Läuft darin",
      matches: "Zeigt Treffer",
      source: "Jobquelle",
    },
  },
} satisfies Translation<Messages["homeHero"]>;
