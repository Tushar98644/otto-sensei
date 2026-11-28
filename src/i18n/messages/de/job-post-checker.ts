import type { Messages } from "..";
import type { Translation } from "../../types";

// The job post checker page for people hiring, and the tool on it, in German.
export default {
  meta: {
    title: "Kostenloser Stellenanzeigen-Check: Vergleich mit offenen Jobs",
    description:
      "Füge eine Stellenanzeige ein und sieh, wie ihre geforderte Berufserfahrung und ihre Fähigkeiten im Vergleich zu ähnlichen offenen Jobs auf derselben Stufe abschneiden. Zahlen aus aktuellen Anzeigen. Kostenlos, ohne Anmeldung.",
  },
  toolName: "Stellenanzeigen-Check von {brand}",
  eyebrow: "Kostenlos, für alle, die einstellen",
  title: "Wie steht deine Stellenanzeige",
  titleEm: "im Vergleich da?",
  intro:
    "Sieh, wie viele Jahre ähnliche offene Anzeigen verlangen und welche Fähigkeiten sie nennen, die deine nicht nennt. Zahlen aus aktuellen Anzeigen, keine Ratschläge.",
  faqTitle: "So funktioniert der Check",
  faq: {
    compared: {
      question: "Was vergleicht der Check?",
      answer:
        "Die Mindestjahre an Berufserfahrung, die deine Anzeige verlangt, und die Fähigkeiten, die sie nennt, mit offenen Anzeigen für dieselbe Art von Rolle auf derselben Stufe. Otto liest Rollenbereich und Stufe aus deinem Titel, so wie bei jeder Anzeige, die er sammelt, und du kannst beides ändern.",
    },
    similar: {
      question: "Welche Anzeigen gelten als ähnlich?",
      answer:
        "Offene Anzeigen der letzten {days} Tage mit demselben Rollenbereich und derselben Stufe. Ein Job, der in mehreren Städten ausgeschrieben ist, zählt einmal, und Initiativbewerbungen wie „Werde Teil unseres Talentpools“ zählen nicht.",
    },
    sample: {
      question: "Warum heißt es, es gebe nicht genug ähnliche Anzeigen?",
      answer:
        "Bei weniger als {min} ähnlichen Anzeigen sagt ein Anteil oder ein Median mehr über Zufall als über den Markt, deshalb zeigt Otto dann gar keine Zahlen. Probier eine benachbarte Stufe oder einen anderen Rollenbereich.",
    },
    years: {
      question: "Wie wird die Berufserfahrung gelesen?",
      answer:
        "Aus Formulierungen wie „mindestens 3 Jahre Berufserfahrung“ oder „5+ years of experience“, wobei die kleinste verlangte Zahl zählt. Viele Anzeigen nennen keine, deshalb steht „Keine oder 1 Jahr“ für beides.",
    },
    skills: {
      question: "Welche Fähigkeiten zeigt er?",
      answer:
        "Bis zu {top} Fähigkeiten, Tools und Zertifikate, die ähnliche Anzeigen am häufigsten nennen, jeweils mit dem Anteil der Anzeigen, die sie nennen, aufgeteilt in die, die deine Anzeige nennt, und die, die ihr fehlen.",
    },
    stored: {
      question: "Wird meine Anzeige gespeichert oder weitergegeben?",
      answer:
        "Nein. Deine Anzeige wird auf unserem Server gelesen, um Jahre und Fähigkeiten zu finden, und dann verworfen. Die Ergebnisse sind Zahlen über viele Anzeigen: Text, Firma oder Link eines anderen Jobs werden nie gezeigt.",
    },
    advice: {
      question: "Sollte meine Anzeige verlangen, was andere verlangen?",
      answer:
        "Nicht deswegen allein. Die Zahlen zeigen, was ähnliche Anzeigen verlangen, nicht was deine Rolle braucht oder wer sich bewirbt. Nutze sie, um eine ungewöhnliche Anforderung zu erkennen, und entscheide dann für deine Rolle.",
    },
  },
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
  levels: {
    entry: "Einstieg",
    mid: "Mit Berufserfahrung",
    senior: "Senior",
    lead: "Lead und höher",
  },
  tool: {
    privacy: "Deine Anzeige wird auf unserem Server gelesen und dann verworfen.",
    jobTitle: {
      label: "Jobtitel",
      placeholder: "Senior Backend-Entwickler:in",
      missing: "Gib den Jobtitel ein, zum Beispiel „Produktdesigner:in“.",
    },
    post: {
      label: "Stellenanzeige oder Anforderungen",
      hint: "Optional. Füge die ganze Anzeige ein oder nur, was sie verlangt.",
    },
    family: { label: "Rollenbereich", read: "Aus dem Titel lesen" },
    level: { label: "Stufe", read: "Aus dem Titel lesen" },
    submit: "Mit offenen Anzeigen vergleichen",
    errors: {
      busy: "Das sind viele Checks auf einmal. Versuch es gleich noch einmal.",
      invalid: "Prüf den Titel und die Anzeige und versuch es dann noch einmal.",
      failed:
        "Deine Anzeige konnte gerade nicht verglichen werden. Versuch es in einer Minute noch einmal.",
    },
    noFamily: {
      title: "Otto konnte die Art der Rolle nicht erkennen",
      body: "Wähl oben einen Rollenbereich und vergleiche noch einmal.",
    },
    notEnough: {
      title: "Nicht genug ähnliche Anzeigen",
      body: "Weniger als {min} offene Anzeigen passen zu diesem Rollenbereich und dieser Stufe, zu wenige für faire Zahlen. Probier eine benachbarte Stufe oder einen anderen Rollenbereich.",
    },
    result: {
      family: "Rollenbereich",
      level: "Stufe",
      similar: {
        one: "{count} ähnliche offene Anzeige",
        other: "{count} ähnliche offene Anzeigen",
      },
      years: {
        title: "Berufserfahrung",
        asked: {
          one: "Deine Anzeige verlangt mindestens {count} Jahr Berufserfahrung.",
          other: "Deine Anzeige verlangt mindestens {count} Jahre Berufserfahrung.",
        },
        none: "Deine Anzeige nennt keine Mindestzahl an Jahren.",
        atLeast: "{share} der ähnlichen Anzeigen verlangen genauso viele Jahre oder mehr.",
        naming: "{share} der ähnlichen Anzeigen nennen ein Minimum.",
        median: {
          one: "Unter diesen liegt der Median bei {count} Jahr.",
          other: "Unter diesen liegt der Median bei {count} Jahren.",
        },
        noMedian: "Zu wenige davon nennen ein Minimum, um einen Median anzugeben.",
        buckets: {
          upToOne: "Keine oder 1 Jahr",
          two: "2 Jahre",
          threeToFour: "3 bis 4 Jahre",
          fivePlus: "5 Jahre oder mehr",
        },
      },
      skills: {
        title: "Häufige Fähigkeiten",
        intro:
          "Am häufigsten in ähnlichen Anzeigen genannt, mit dem Anteil der Anzeigen, die sie nennen.",
        missing: "Nicht in deiner Anzeige",
        named: "Auch in deiner Anzeige",
        allNamed: "Deine Anzeige nennt jede häufige Fähigkeit hier.",
        none: "Keine Fähigkeit kommt in diesen Anzeigen oft genug vor, um sie häufig zu nennen.",
        share: "{name}, in {share} der Anzeigen",
      },
      source:
        "Aus offenen Anzeigen, die Otto in den letzten {days} Tagen gelesen hat. Nur Zahlen: kein Text, keine Firma und kein Link eines Jobs.",
    },
  },
} satisfies Translation<Messages["jobPostChecker"]>;
