import type { Messages } from "..";
import type { Translation } from "../../types";

// The bullet checker page in German; the flags' own words are in lint.ts.
export default {
  meta: {
    title: "Kostenloser Check für Lebenslauf-Stichpunkte",
    description:
      "Füge bis zu {max} Zeilen aus deinem Lebenslauf ein und sieh, welche schwach beginnen, keine Zahl oder kein Ergebnis nennen oder Floskeln nutzen. Kostenlos.",
  },
  toolName: "Stichpunkt-Check von {brand}",
  eyebrow: "Kostenlos, ohne Anmeldung",
  title: "Prüf deine Lebenslaufzeilen,",
  titleEm: "eine nach der anderen.",
  intro:
    "Otto prüft jede Zeile auf einen schwachen Anfang, eine fehlende Zahl oder ein fehlendes Ergebnis, Floskeln, vage Wörter und mehr und sagt dir, warum jeder Hinweis zählt.",
  tool: {
    label: "Deine Lebenslaufzeilen",
    placeholder:
      "Füge die Zeilen zu einem Job ein, eine pro Zeile:\nVerantwortlich für den Firmenblog\nHalf beim Redesign der Website",
    hint: "Bis zu {max} Zeilen. Aufzählungszeichen wie • und - sind kein Problem.",
    privacy: "Wird in deinem Browser geprüft. Deine Zeilen verlassen ihn nie.",
    ended: "Diese Zeilen sind aus einem Job, den ich nicht mehr habe",
    submit: "Zeilen prüfen",
    sample: { try: "Mit Beispielzeilen testen", clear: "Leeren" },
    empty: "Füge mindestens eine Zeile zum Prüfen ein.",
    failed: {
      title: "Die Prüfung wurde nicht geladen",
      body: "Prüf deine Verbindung und versuch es noch einmal.",
    },
    result: {
      title: "Was Otto gefunden hat",
      summary: "Zeilen mit etwas zu verbessern: {flagged} von {total}.",
      clean: "Otto hat in diesen Zeilen nichts zu bemängeln gefunden.",
      more: "Otto hat die ersten {max} Zeilen geprüft. Füge den Rest danach ein, um ihn zu prüfen.",
      line: "Zeile {number}",
      lineClean: "Nichts zu bemängeln.",
      example: {
        meta: "Lebenslauf-Beispiel: {role}",
        before: "Vorher",
        after: "Nachher",
        link: "Ganzes Beispiel ansehen",
      },
    },
    cta: {
      body: {
        one: "Bitte Otto, eine Zeile zu verbessern, dann fragt er zuerst nach der fehlenden Angabe und schreibt die Zeile aus deiner Antwort. Ein kostenloses Konto enthält {count} Zeilenkorrektur pro Monat.",
        other:
          "Bitte Otto, eine Zeile zu verbessern, dann fragt er zuerst nach der fehlenden Angabe und schreibt die Zeile aus deiner Antwort. Ein kostenloses Konto enthält {count} Zeilenkorrekturen pro Monat.",
      },
      button: "Lass Otto sie verbessern",
      note: "Melde dich mit Google oder einem Code per E-Mail an und verbessere deine Zeilen dann im Studio.",
      failed:
        "Das Studio hat sich nicht geöffnet. Prüfe deine Verbindung und versuch es dann noch einmal.",
    },
  },
  faqTitle: "Was der Check macht",
  faq: {
    looksFor: {
      question: "Worauf achtet der Check?",
      answer:
        "Wie jede Zeile beginnt, ob sie sagt, was sich verändert hat und wie stark, und ob sie sagt, wie du es gemacht hast. Außerdem markiert er „ich“ und „mein“, Floskeln, vage Wörter, Zeilen, die wie eine Stellenbeschreibung klingen, zu lange oder zu kurze Zeilen, doppelte Zeilen und uneinheitliche Punkte am Zeilenende.",
    },
    languages: {
      question: "Welche Sprachen liest er?",
      answer:
        "Die Sprache dieser Seite. Englisch, Spanisch, Portugiesisch, Französisch und Deutsch haben jeweils eigene Wortlisten. Passiv und Vergangenheitsform prüft er nur auf Englisch.",
    },
    noScore: {
      question: "Warum gibt es keine Punktzahl?",
      answer:
        "Eine Punktzahl würde mehr behaupten, als eine Zeilenprüfung weiß. Otto zeigt dir, was er in jeder Zeile gefunden hat und warum es zählt, und überlässt das Urteil dir.",
    },
    noNumber: {
      question: "Was, wenn ich keine Zahl habe?",
      answer:
        "Beschreib in Worten, was sich verändert hat: was schneller, einfacher oder leichter wurde, und für wen. Eine fehlende Zahl ist einen Blick wert, aber kein Muss. Eine Zeile ganz ohne Ergebnis verbesserst du am besten zuerst.",
    },
    limits: {
      question: "Was prüft er nicht?",
      answer:
        "Ob eine Zeile stimmt oder wie gut die Arbeit war. Er liest Wörter, kann also eine starke, ungewöhnlich formulierte Zeile übersehen oder eine schwache durchlassen. Lies jeden Hinweis als Frage, nicht als Urteil.",
    },
    stored: {
      question: "Werden meine Zeilen gespeichert?",
      answer:
        "Nein. Die Prüfung läuft in deinem Browser, und deine Zeilen verlassen ihn nie. Du brauchst kein Konto.",
    },
    fix: {
      question: "Kann Otto die Zeilen für mich verbessern?",
      answer:
        "Ja, im Studio. Er fragt zuerst nach der fehlenden Angabe, schreibt die Zeile dann aus deiner Antwort, und du übernimmst, bearbeitest oder überspringst jeden Vorschlag. Ein kostenloses Konto enthält {fixes} Zeilenkorrekturen pro Monat, {pro} enthält {proFixes}. Sieh dir an, <link>was Pro enthält</link>.",
    },
  },
  closing: {
    otto: "Otto, der Otter, liest einen Lebenslauf",
    title: "Zeilen im Lebenslauf fertig? Otto findet Jobs, die dazu passen.",
    cta: "Jobs ansehen, die zu deinem Lebenslauf passen",
    note: "Otto findet jeden Tag Jobs, die zu deinem Lebenslauf passen.",
  },
} satisfies Translation<Messages["bulletChecker"]>;
