import type { Messages } from "..";
import type { Translation } from "../../types";

// The notice period calculator page in German.
export default {
  meta: {
    title: "Kündigungsfrist-Rechner: dein letzter Tag",
    description:
      "Gib den Tag deiner Kündigung und deine Frist in Tagen, Wochen oder Monaten ein und sieh deinen letzten Arbeitstag und die Arbeitstage bis dahin.",
  },
  toolName: "Kündigungsfrist-Rechner von {brand}",
  eyebrow: "Kostenlos, ohne Anmeldung",
  title: "Wann ist dein",
  titleEm: "letzter Arbeitstag?",
  intro:
    "Gib den Tag ein, an dem du kündigst, und wie lang deine Kündigungsfrist ist. Otto rechnet deinen letzten Tag aus, den Wochentag und die verbleibenden Arbeitstage.",
  tool: {
    given: "Tag der Kündigung",
    amount: "Kündigungsfrist",
    unit: "Einheit",
    units: { days: "Tagen", weeks: "Wochen", months: "Monaten" },
    countFirstDay: "Den Kündigungstag als Tag 1 zählen",
    countFirstDayHint:
      "In Deutschland zählt der Tag des Zugangs meist nicht mit. Manche Arbeitgeber im Ausland zählen ihn, dann endet die Frist einen Tag früher.",
    result: {
      title: "Dein letzter Arbeitstag",
      calendar: {
        one: "{count} Kalendertag Kündigungsfrist",
        other: "{count} Kalendertage Kündigungsfrist",
      },
      working: {
        one: "{count} Arbeitstag, Montag bis Freitag",
        other: "{count} Arbeitstage, Montag bis Freitag",
      },
      weekend:
        "Er fällt auf ein Wochenende, dein letzter Tag im Büro ist dann vielleicht der Freitag davor. Frag die Personalabteilung.",
      note: "Feiertage sind nicht abgezogen. Wie die Frist gezählt wird, regelt dein Vertrag.",
    },
    empty: "Wähle den Tag der Kündigung und eine Frist.",
    invalid: "Nutze eine Frist von 1 bis 365 Tagen, 52 Wochen oder 12 Monaten.",
  },
  faqTitle: "Zur Kündigungsfrist",
  faq: {
    count: {
      question: "Beginnt die Frist am Tag der Kündigung?",
      answer:
        "In Deutschland beginnt sie am Tag nach dem Zugang des Schreibens. Lass das Häkchen oben also meist weg. Im Ausland zählen manche Arbeitgeber den Kündigungstag als Tag 1.",
    },
    months: {
      question: "Wie werden Fristen in Monaten gezählt?",
      answer:
        "Bis zum gleichen Datum im späteren Monat: Ein Monat ab dem 15. März endet am 15. April. Ist der Monat kürzer, endet sie am letzten Tag, ein Monat ab dem 31. Januar also am 28. Februar.",
    },
    common: {
      question: "Wie lang ist die gesetzliche Kündigungsfrist?",
      answer:
        'Für Arbeitnehmer vier Wochen zum 15. oder zum Monatsende, in der Probezeit zwei Wochen, wenn der Vertrag nichts anderes sagt. "Zum Monatsende" heißt: Rechne die Frist aus und geh dann zum nächsten 15. oder Monatsletzten.',
    },
    holidays: {
      question: "Zählen Wochenenden und Feiertage mit?",
      answer:
        "Die Frist läuft in Kalendertagen, Wochenenden eingeschlossen. Die Arbeitstage helfen dir, die Übergabe zu planen. Feiertage unterscheiden sich je Bundesland, deshalb sind sie nicht abgezogen.",
    },
    stored: {
      question: "Wird gespeichert, was ich eingebe?",
      answer: "Nein. Die Rechnung läuft in deinem Browser. Du brauchst kein Konto.",
    },
  },
  closing: {
    otto: "Otto, der Otter, liest einen Lebenslauf",
    title: "Du gehst für etwas Besseres? Sieh Jobs, die zu deinem Lebenslauf passen.",
    cta: "Jobs ansehen, die zu deinem Lebenslauf passen",
    note: "Otto findet jeden Tag Jobs, die zu deinem Lebenslauf passen.",
  },
} satisfies Translation<Messages["noticePeriod"]>;
