import type { Messages } from "..";
import type { Translation } from "../../types";

export default {
  cta: {
    check: "Lebenslauf prüfen",
    continueWith: "Weiter mit {title}",
  },
  day: {
    eyebrow: "Ein Tag mit Otto",
    title: "Starte deinen Tag mit Jobs, die passen.",
    dim: "Jeder nächste Schritt, entworfen, damit du ihn prüfst.",
    lead: "<b>Jeden Tag eine kurze Liste.</b> Otto findet die Jobs, die zu dir passen, und entwirft die nächsten Schritte. Du prüfst jeden Entwurf, änderst, was du willst, und schickst ihn ab.",
    sample: "Beispieltag",
    steps: {
      checked: { title: "Lebenslauf geprüft", text: "Zwei Zeilen verbessert" },
      jobs: { title: "6 neue passende Jobs", text: "Top 3 angepasst" },
      filled: { title: "Formular von {company} ausgefüllt", text: "Du hast auf Senden geklickt" },
      interview: { title: "Interview bei {company}", text: "Vorbereitungspaket fertig" },
    },
    done: "Erledigt",
    next: "Als Nächstes",
    now: "Jetzt",
    progress: "Heute erledigt <b>{done} von {total}</b>",
    caption:
      "Beispieldaten. Anpassen, Formulare ausfüllen und Vorbereitungspakete gehören zu {plans}.",
  },
  pricing: {
    eyebrow: "Preise",
    title: "Starte kostenlos.",
    dim: "Zahle erst, wenn die Jobsuche Fahrt aufnimmt.",
    lead: "<b>{free} umfasst den Lebenslauf-Check und deine {matches} passendsten Jobs.</b> {pro} bringt Anpassungen, Anschreiben und Nachfass-Nachrichten.",
    trialLead: "Teste {pro} {days} Tage lang für {price}.",
    compare: "Alle Pläne vergleichen",
    audience: {
      free: "Für einen ersten Blick.",
      pro: "Für eine aktive Jobsuche.",
      max: "Für eine intensive Jobsuche.",
    },
    noCard: "Keine Karte nötig",
    perMonth: "/ Monat",
    perMonthSpoken: "pro Monat",
    perYear: "/ Jahr",
    perYearSpoken: "pro Jahr",
    yearly: "oder {price} im Jahr",
    trialTag: "{price} für {days} Tage",
    tryFor: "{plan} für {price} testen",
    choose: "{plan} wählen",
    eachMonth: "Jeden Monat",
    features: {
      check: "<b>Lebenslauf-Check</b>, so wie Bewerbersoftware ihn liest",
      fixes: { one: "<b>{count}</b> Zeilenkorrektur", other: "<b>{count}</b> Zeilenkorrekturen" },
      matches: "Deine <b>{count} passendsten</b> Jobs",
      freeFiles: "{resumes}, {templates}, als PDF",
      tailored: {
        one: "<b>{count}</b> angepasster Lebenslauf",
        other: "<b>{count}</b> angepasste Lebensläufe",
      },
      letters: "<b>{count}</b> Anschreiben, Nachfass-Nachrichten und Vorbereitungspakete",
      everyMatch: "<b>Jeder</b> passende Job, mit Filtern",
      proFiles: "{resumes}, Word-Dateien, Portfolio-Website",
      everything: "Alles aus {plan}, und mehr:",
      resumes: { one: "{count} Lebenslauf", other: "{count} Lebensläufe" },
      templates: { one: "{count} Vorlage", other: "{count} Vorlagen" },
      tracked: { one: "{count} verfolgter Job", other: "{count} verfolgte Jobs" },
    },
    notes: {
      dollars: "Preise in US-Dollar",
      trial: {
        one: "Der Test für {price} enthält {count} angepassten Lebenslauf",
        other: "Der Test für {price} enthält {count} angepasste Lebensläufe",
      },
      cancel: "Jederzeit kündbar",
    },
  },
  closing: {
    otterAlt: "Otto, der Otter",
    title: "Wissen, was heute zu tun ist.",
    lead: "Starte mit einem kostenlosen Lebenslauf-Check. <b>Keine Karte nötig.</b>",
    sample: "Beispieltag ansehen",
  },
  footer: {
    tagline: "Deine ganze Jobsuche an einem Ort. Otto entwirft. Du entscheidest.",
    groups: {
      explore: "Entdecken",
      company: "Unternehmen",
    },
    links: {
      resumeCheck: "Lebenslauf-Check",
      jobs: "Jobs und Karte",
      chrome: "Otto für Chrome",
      resumeChecker: "Lebenslauf-Checker",
      connector: "Otto Jobs Connector",
      contact: "Kontakt",
    },
  },
} satisfies Translation<Messages["homeClose"]>;
