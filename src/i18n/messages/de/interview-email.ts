import type { Messages } from "..";
import type { Translation } from "../../types";

// The interview email generator page in German.
export default {
  meta: {
    title: "Dankes-E-Mail nach dem Vorstellungsgespräch",
    description:
      "Schreib eine Dankes-E-Mail nach dem Gespräch, eine Nachfrage, wenn nichts kommt, oder eine Statusanfrage. Angaben rein, kopieren. Kostenlos, ohne KI.",
  },
  toolName: "E-Mail-Generator nach dem Vorstellungsgespräch von {brand}",
  eyebrow: "Kostenlos, ohne Anmeldung",
  title: "Die E-Mail nach dem Gespräch,",
  titleEm: "in einer Minute geschrieben.",
  intro:
    "Wähle die E-Mail, gib ein paar Angaben ein und kopiere eine kurze, höfliche Nachricht: ein Dankeschön, eine Nachfrage, wenn es still geworden ist, oder eine Frage zum Stand deiner Bewerbung.",
  tool: {
    kind: "E-Mail",
    kinds: {
      thankYou: "Dankeschön nach dem Gespräch",
      followUp: "Nachfrage, keine Antwort",
      checkIn: "Stand meiner Bewerbung",
    },
    name: "Dein Name",
    contact: "Name der Person (optional)",
    company: "Firma",
    role: "Stelle",
    day: "Datum des Gesprächs oder der Bewerbung (optional)",
    detail: "Ein Thema aus dem Gespräch (optional)",
    detailHint:
      "Ein Thema aus dem Gespräch macht das Dankeschön persönlich, z. B. das neue Reporting-Tool.",
    result: {
      title: "Deine E-Mail",
      subject: "Betreff",
      copy: "E-Mail kopieren",
      copied: "Kopiert",
      cantCopy: "Kopieren ging nicht. Markiere die E-Mail und kopiere sie selbst.",
    },
    empty: "Gib deinen Namen, die Firma und die Stelle ein, um deine E-Mail zu sehen.",
    timing: {
      thankYou:
        "Schick sie innerhalb eines Tages nach dem Gespräch, eine E-Mail an jede Person, die du getroffen hast.",
      followUp:
        "Warte bis zum genannten Termin oder etwa eine Woche, bevor du nachfragst. Eine Nachfrage reicht.",
      checkIn:
        "Warte ein bis zwei Wochen nach der Bewerbung und schreib, wenn möglich, einer namentlich bekannten Person.",
    },
  },
  email: {
    greeting: "Hallo {contact},",
    greetingNoName: "Guten Tag,",
    thanks: "Nochmals vielen Dank für Ihre Zeit.",
    signOff: "Viele Grüße",
    thankYou: {
      subject: "Vielen Dank: Gespräch zur Stelle {role}",
      withDay: "vielen Dank für das Gespräch am {day} über die Stelle als {role} bei {company}.",
      noDay: "vielen Dank für das Gespräch über die Stelle als {role} bei {company}.",
      detail: "Besonders gefallen hat mir der Austausch über {detail}.",
      middle:
        "Das Gespräch hat mein Interesse an der Stelle noch verstärkt, und ich würde das Team gern unterstützen. Wenn Sie noch etwas von mir brauchen, melden Sie sich gern.",
    },
    followUp: {
      subject: "Nachfrage: Gespräch zur Stelle {role}",
      withDay:
        "ich melde mich zu meinem Gespräch am {day} über die Stelle als {role} bei {company}.",
      noDay: "ich melde mich zu meinem Gespräch über die Stelle als {role} bei {company}.",
      middle:
        "Ich bin weiterhin sehr interessiert und wollte fragen, ob es schon Neuigkeiten zu den nächsten Schritten oder zum Zeitplan gibt.",
    },
    checkIn: {
      subject: "Stand meiner Bewerbung: {role}",
      withDay:
        "ich habe mich am {day} auf die Stelle als {role} bei {company} beworben und wollte nach dem aktuellen Stand fragen.",
      noDay:
        "ich habe mich auf die Stelle als {role} bei {company} beworben und wollte nach dem aktuellen Stand fragen.",
      middle:
        "Ich bin sehr an der Stelle interessiert und schicke gern weitere Unterlagen, wenn das hilft.",
    },
  },
  faqTitle: "E-Mails nach dem Gespräch",
  faq: {
    when: {
      question: "Wann schicke ich eine Dankes-E-Mail nach dem Vorstellungsgespräch?",
      answer:
        "Innerhalb eines Tages. Schick jeder Person, die das Gespräch geführt hat, eine eigene kurze E-Mail und nenne ein Thema aus dem Gespräch, damit sie nicht wie eine Vorlage klingt.",
    },
    long: {
      question: "Wie lang sollte sie sein?",
      answer:
        "Höchstens drei kurze Absätze. Bedanke dich, schreib einen konkreten Satz und sag, dass du interessiert bist. Mehr nicht.",
    },
    followUp: {
      question: "Wie lange warte ich, bevor ich nachfrage?",
      answer:
        "Bis zum genannten Termin. Wurde keiner genannt, etwa eine Woche. Eine höfliche Nachfrage reicht; danach bewirb dich weiter woanders.",
    },
    subject: {
      question: "Welchen Betreff nehme ich?",
      answer:
        'Etwas Schlichtes, das die Stelle nennt, z. B. "Vielen Dank: Gespräch zur Stelle Datenanalyst". Der Generator schreibt für jede E-Mail einen Betreff.',
    },
    stored: {
      question: "Wird gespeichert, was ich eingebe?",
      answer:
        "Nein. Die E-Mail entsteht in deinem Browser, und nichts, was du eingibst, verlässt ihn. Du brauchst kein Konto.",
    },
  },
  closing: {
    otto: "Otto, der Otter, liest einen Lebenslauf",
    title:
      "Auf der Suche nach dem nächsten Gespräch? Otto findet Jobs, die zu deinem Lebenslauf passen.",
    cta: "Jobs ansehen, die zu deinem Lebenslauf passen",
    note: "Otto findet jeden Tag Jobs, die zu deinem Lebenslauf passen.",
  },
} satisfies Translation<Messages["interviewEmail"]>;
