import type { Messages } from "..";
import type { Translation } from "../../types";

// Your week with Otto, in German.
export default {
  title: "Deine Woche mit Otto",
  titleWeek: "Deine Woche mit Otto · {week}",
  titleWeekSpoken: "Deine Woche mit Otto, {week}",
  facts: {
    applications: { one: "{count} Bewerbung", other: "{count} Bewerbungen" },
    offers: { one: "{count} Angebot", other: "{count} Angebote" },
    interviews: { one: "{count} Interview", other: "{count} Interviews" },
    tailored: { one: "{count} angepasste Version", other: "{count} angepasste Versionen" },
    letters: { one: "{count} Anschreiben", other: "{count} Anschreiben" },
    days: { one: "{count} Tag mit Otto", other: "{count} Tage mit Otto" },
  },
  list: { two: "{first} und {second}", three: "{first}, {second} und {third}" },
  summary: {
    facts: "{facts}.",
    quiet: "Eine ruhige Woche, und eine kleine Idee für diese.",
    empty: "Ein paar Seiten über deine Woche.",
  },
  ready: { title: "Deine Woche mit Otto ist fertig", body: "{week}: {summary}" },
  compare: {
    more: "{count} mehr als letzte Woche",
    same: "Genauso viele wie letzte Woche",
    last: "Letzte Woche: {fact}",
  },
  effort: {
    applications: { one: "Bewerbung gesendet", other: "Bewerbungen gesendet" },
    tailored: { one: "angepasste Version", other: "angepasste Versionen" },
    letters: { one: "Anschreiben geschrieben", other: "Anschreiben geschrieben" },
    messages: {
      one: "Antwort oder Nachricht geschrieben",
      other: "Antworten und Nachrichten geschrieben",
    },
    preps: { one: "Interview vorbereitet", other: "Interviews vorbereitet" },
  },
  move: "{company}: {journey}",
  journey: "{from}, dann {to}",
  card: {
    quiet: "Ruhig",
    open: "Deine Woche öffnen",
    earlier: "Frühere Wochen",
    quietWeek: "Eine ruhige Woche",
    cantOpen: "Diese Woche ließ sich nicht öffnen",
    tryAgain: "Bitte versuch es noch mal.",
  },
  story: {
    previous: "Vorherige Seite",
    next: "Nächste Seite",
    role: "Seite",
    slide: "{at} von {count}: {tab}",
    announce: "{at} von {count}. {text}",
    end: "Das war deine Woche.",
    touchHint: "Tippe oder wische zum Umblättern",
    keyHint: "Drück → oder die Leertaste für die nächste Seite",
    save: "Als Bild speichern",
    done: "Fertig",
  },
  tabs: {
    opening: "Deine Woche",
    effort: "Die Arbeit",
    momentum: "Antworten",
    attention: "Wer geschaut hat",
    working: "Was funktioniert",
    jobs: "Jobs",
    days: "Deine Tage",
    next: "Nächste Woche",
    quiet: "Deine Woche",
  },
  opening: {
    lead: "{summary} So lief es, Seite für Seite.",
    see: "Deine Woche ansehen",
    later: "Später ansehen",
  },
  momentum: {
    good: "{good} diese Woche.",
    heard: {
      one: "{count} Firma hat dir geantwortet.",
      other: "{count} Firmen haben dir geantwortet.",
    },
    heardWith: {
      one: "{count} Firma hat dir geantwortet, mit {good}.",
      other: "{count} Firmen haben dir geantwortet, mit {good}.",
    },
  },
  views: {
    shareTotal: {
      one: "Aufruf deines Lebenslauf-Links bisher",
      other: "Aufrufe deines Lebenslauf-Links bisher",
    },
    share: { one: "Aufruf deines Lebenslaufs", other: "Aufrufe deines Lebenslaufs" },
    portfolioTotal: {
      one: "Aufruf deines Portfolios bisher",
      other: "Aufrufe deines Portfolios bisher",
    },
    portfolio: { one: "Aufruf deines Portfolios", other: "Aufrufe deines Portfolios" },
    sinceStart: "Seit es online ist",
    since: "Seit dem {date}",
    note: "Gezählt ohne dich, Link-Vorschauen und Suchmaschinen.",
  },
  working: {
    eyebrow: "Aus deinen eigenen Bewerbungen",
    note: "Otto sagt erst, was besser läuft, wenn es genug zum Vergleichen gibt.",
  },
  jobs: {
    matches: { one: "neuer Treffer diese Woche", other: "neue Treffer diese Woche" },
    saved: { one: "Job gespeichert", other: "Jobs gespeichert" },
    best: "Dein bester Treffer",
    savedToo: {
      one: "Du hast {count} Job für später gespeichert.",
      other: "Du hast {count} Jobs für später gespeichert.",
    },
  },
  days: {
    label: { one: "Tag mit Otto. {line}", other: "Tage mit Otto. {line}" },
    every: "Jeden einzelnen Tag.",
    most: "Fast die ganze Woche.",
    steady: "Eine stetige Woche.",
    few: "Jeder Besuch bringt dich weiter.",
    on: "{day}: mit Otto",
    off: "{day}: ein freier Tag",
  },
  next: { title: { one: "Dein nächster Schritt.", other: "Deine {count} nächsten Schritte." } },
  steps: {
    // No full stop: the short date already ends in one ("23. Nov.").
    prep: { title: "Dein Interview bei {company}", detail: "Am {day}", cta: "Öffnen" },
    followUp: {
      title: "Bei {company} nachfassen",
      detail: "Eine kurze, freundliche Nachricht hält dich auf ihrer Liste.",
      cta: "Öffnen",
    },
    tailor: {
      title: "Für {company} anpassen",
      detail: "{title}, wartet noch in deinen gespeicherten Jobs.",
      detailBlank: "Ein Job, den du gespeichert hast.",
      cta: "Anpassen",
    },
    jobs: {
      title: "Such dir einen Job zum Bewerben aus",
      detail: "Deine besten Treffer warten im Tab Jobs.",
      cta: "Jobs öffnen",
    },
    log: {
      title: "Verbessere eine Zeile im Lebenslauf",
      detail: "Otto markiert die Zeilen, die sich zuerst lohnen.",
      cta: "Lebensläufe öffnen",
    },
    upload: {
      title: "Füge deinen Lebenslauf hinzu",
      detail: "Otto liest ihn und zeigt, was du zuerst verbessern solltest.",
      cta: "Hochladen",
    },
  },
  quiet: {
    title: "Eine ruhige Woche.",
    body: "Solche Wochen gibt es, und deine Lebensläufe und Jobs sind da, wo du sie gelassen hast.",
    step: "Wenn du so weit bist, hier ein kleiner Schritt.",
  },
  // The week sits before a colon or in brackets: its short month already ends in a full stop.
  spoken: {
    opening: "Deine Woche mit Otto, {week}: {summary}",
    counted: "{count} {label}",
    shareTotal: {
      one: "Dein Lebenslauf-Link wurde bisher {count}-mal geöffnet.",
      other: "Dein Lebenslauf-Link wurde bisher {count}-mal geöffnet.",
    },
    share: {
      one: "Dein Lebenslauf wurde {count}-mal geöffnet.",
      other: "Dein Lebenslauf wurde {count}-mal geöffnet.",
    },
    portfolioTotal: {
      one: "Dein Portfolio hat bisher {count} Aufruf.",
      other: "Dein Portfolio hat bisher {count} Aufrufe.",
    },
    portfolio: {
      one: "Dein Portfolio hatte {count} Aufruf.",
      other: "Dein Portfolio hatte {count} Aufrufe.",
    },
    matches: {
      one: "{count} neuer Treffer diese Woche.",
      other: "{count} neue Treffer diese Woche.",
    },
    best: "Bester Treffer: {title} bei {company}.",
    saved: {
      one: "Du hast {count} Job gespeichert.",
      other: "Du hast {count} Jobs gespeichert.",
    },
    days: {
      one: "{count} Tag mit Otto diese Woche.",
      other: "{count} Tage mit Otto diese Woche.",
    },
    next: "Für nächste Woche: {steps}.",
    quiet: "Eine ruhige Woche ({week}). Solche Wochen gibt es.",
    quietIdea: "Eine Idee für diese Woche: {step}.",
  },
  image: {
    preview: "Vorschau des Bildes",
    title: "Speichere deine Woche als Bild",
    failed: "Dieser Browser konnte das Bild nicht erstellen.",
    about: "1080 × 1920, hier in deinem Browser erstellt. Nur Zahlen, außer du fügst Namen hinzu.",
    names: "Namen einfügen",
    back: "Zurück",
    download: "Bild herunterladen",
    madeWith: "Erstellt mit {brand}",
    best: "Bester Treffer: {title}, {company}",
    stats: {
      letters: { one: "Anschreiben", other: "Anschreiben" },
      interviews: { one: "Interview", other: "Interviews" },
      offers: { one: "Angebot", other: "Angebote" },
      days: { one: "Tag mit Otto", other: "Tage mit Otto" },
      matches: { one: "neuer Treffer", other: "neue Treffer" },
      opens: { one: "Lebenslauf-Aufruf", other: "Lebenslauf-Aufrufe" },
      views: { one: "Portfolio-Aufruf", other: "Portfolio-Aufrufe" },
    },
  },
} satisfies Translation<Messages["recap"]>;
