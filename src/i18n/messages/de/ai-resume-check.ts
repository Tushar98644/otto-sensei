import type { Messages } from "..";
import type { Translation } from "../../types";

// The "Does my resume sound like AI?" page in German.
export default {
  meta: {
    title: "Klingt mein Lebenslauf nach KI? Gratis-Check",
    description:
      "Füge deinen Lebenslauf ein und finde Wörter und Muster, die Leser mit KI verbinden, etwa nahtlos, maßgeblich oder angehängte Ergebnisse, jeweils mit Grund.",
  },
  toolName: "KI-Klang-Check von {brand}",
  eyebrow: "Kostenlos, ohne Anmeldung",
  title: "Klingt dein Lebenslauf",
  titleEm: "nach KI?",
  intro:
    "Füge deinen Lebenslauf ein, und Otto markiert die Wörter und Muster, bei denen Recruiter an einen Chatbot denken, jeweils mit einem klaren Grund. Alles läuft in deinem Browser.",
  tool: {
    label: "Text deines Lebenslaufs",
    placeholder:
      "Füge deinen Lebenslauf ein, oder nur die Zeilen, bei denen du unsicher bist:\nNahtlose Migration maßgeblich vorangetrieben, wodurch die Qualität stieg",
    hint: "Bis zu {max} Zeichen. Reiner Text reicht.",
    privacy: "Geprüft in deinem Browser. Dein Text verlässt ihn nie.",
    submit: "Lebenslauf prüfen",
    sample: { try: "Beispiel testen", clear: "Leeren" },
    empty: "Füge Text ein, um ihn zu prüfen.",
    result: {
      title: "Was Otto gefunden hat",
      summary: {
        one: "{count} Stelle zum Anschauen.",
        other: "{count} Stellen zum Anschauen.",
      },
      clean:
        "Keins der typischen KI-Wörter oder -Muster. Das beweist nicht, wer den Text geschrieben hat, nur dass diese Zeichen fehlen.",
      line: "Zeile {number}",
      lines: "Zeilen {numbers}",
      words: {
        title: "Wörter, die KI oft nutzt",
        why: "Einmal ist jedes in Ordnung. Zusammen klingen sie nach Chatbot. Nimm das schlichte Verb und nenne, was du konkret getan hast.",
        count: "{count}×",
      },
      tails: {
        title: "Ergebnisse, nach einem Komma angehängt",
        why: 'Zeilen, die mit ", wodurch…" oder ", was zu…" enden, hängen ein vages Ergebnis an statt eines echten. Sag, was sich geändert hat und um wie viel, oder streich den Zusatz.',
      },
      dashes: {
        title: "Viele lange Gedankenstriche",
        why: "{count} Geviertstriche. Chatbots lieben sie, und kaum jemand tippt sie in einen Lebenslauf. Nimm ein Komma, einen Punkt oder eine neue Zeile.",
      },
    },
    sampleText:
      "Nahtlose Migration in die Cloud maßgeblich vorangetrieben, wodurch die Qualität stieg\nGanzheitliche, zukunftsweisende Strategie entwickelt — mit echtem Mehrwert\nMonatliche Cloudkosten um 30 % gesenkt, indem Batch-Jobs auf Spot-Instanzen liefen",
  },
  faqTitle: "Zum Check",
  faq: {
    detector: {
      question: "Ist das ein KI-Detektor?",
      answer:
        "Nein. Kein Tool kann sicher sagen, wer einen Lebenslauf geschrieben hat, und Detektoren mit Prozentwerten liegen oft daneben. Otto zeigt die Wörter und Muster, die Menschen an KI denken lassen, damit du entscheidest, was du änderst.",
    },
    words: {
      question: "Nach welchen Wörtern sucht der Check?",
      answer:
        "Nach Wörtern, die Chatbots viel öfter nutzen als Menschen, etwa nahtlos, maßgeblich, ganzheitlich, zukunftsweisend und Mehrwert, und nach Zeilen, die mit einem vagen Ergebnis nach einem Komma enden. Lange Gedankenstriche zählt er auch.",
    },
    bad: {
      question: "Ist es falsch, KI für den Lebenslauf zu nutzen?",
      answer:
        "Nein. Viele tun es. Das Problem sind allgemeine Formulierungen, die verbergen, was du wirklich getan hast. Behalte deine Fakten, Zahlen und Namen und schreib sie in deinen eigenen Worten.",
    },
    fix: {
      question: "Wie klingt es mehr nach mir?",
      answer:
        "Nimm das schlichte Verb (geleitet, gebaut, gesenkt, geschrieben), nenne, woran du gearbeitet hast, und gib eine echte Zahl oder ein Ergebnis an. Lies es laut vor: Würdest du es so nicht sagen, schreib es neu.",
    },
    languages: {
      question: "Welche Sprachen liest der Check?",
      answer:
        "Die Sprache dieser Seite. Englisch, Spanisch, Portugiesisch, Französisch und Deutsch haben je eine eigene Wortliste.",
    },
    stored: {
      question: "Wird mein Lebenslauf gespeichert?",
      answer:
        "Nein. Der Check läuft in deinem Browser, und dein Text verlässt ihn nie. Du brauchst kein Konto.",
    },
  },
  closing: {
    otto: "Otto, der Otter, liest einen Lebenslauf",
    title: "Bereit zum Bewerben? Otto findet Jobs, die zu deinem Lebenslauf passen.",
    cta: "Jobs ansehen, die zu deinem Lebenslauf passen",
    note: "Otto findet jeden Tag Jobs, die zu deinem Lebenslauf passen.",
  },
} satisfies Translation<Messages["aiResumeCheck"]>;
