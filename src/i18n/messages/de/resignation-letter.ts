import type { Messages } from "..";
import type { Translation } from "../../types";

// The resignation letter generator page in German.
export default {
  meta: {
    title: "Kündigungsschreiben-Generator, kostenlos",
    description:
      "Schreib dein Kündigungsschreiben in einer Minute: Stelle, Firma und letzten Arbeitstag eingeben, Ton wählen, kopieren. Kostenlos, ohne Konto, ohne KI.",
  },
  toolName: "Kündigungsschreiben-Generator von {brand}",
  eyebrow: "Kostenlos, ohne Anmeldung",
  title: "Schreib deine Kündigung",
  titleEm: "und geh im Guten.",
  intro:
    "Gib ein paar Angaben ein, wähle einen Ton und kopiere ein kurzes, höfliches Schreiben zum Ausdrucken und Unterschreiben. Alles passiert in deinem Browser.",
  tool: {
    name: "Dein Name",
    manager: "Name deiner Führungskraft (optional)",
    company: "Firma",
    role: "Deine Stelle",
    lastDay: "Dein letzter Arbeitstag",
    lastDayHint:
      "Prüf deine Kündigungsfrist im Vertrag. Gesetzlich sind es meist vier Wochen zum 15. oder Monatsende.",
    reason: "Grund",
    reasons: {
      none: "Keinen nennen",
      newJob: "Neue Stelle",
      growth: "Berufliche Entwicklung",
      relocation: "Umzug",
      personal: "Persönliche Gründe",
      study: "Studium oder Weiterbildung",
    },
    tone: "Ton",
    tones: { formal: "Förmlich", warm: "Herzlich" },
    help: "Hilfe bei der Übergabe anbieten",
    immediate: "Ich möchte so bald wie möglich gehen",
    result: {
      title: "Dein Schreiben",
      subject: "Betreff",
      copy: "Schreiben kopieren",
      copied: "Kopiert",
      cantCopy: "Kopieren ging nicht. Markiere das Schreiben und kopiere es selbst.",
    },
    empty: "Gib Name, Firma, Stelle und letzten Arbeitstag ein, um dein Schreiben zu sehen.",
  },
  letter: {
    subject: "Kündigung: {name}, {role}",
    notice:
      "hiermit kündige ich mein Arbeitsverhältnis als {role} bei {company} fristgerecht zum {lastDay}.",
    noticeNow:
      "hiermit kündige ich mein Arbeitsverhältnis als {role} bei {company} zum nächstmöglichen Zeitpunkt.",
    reasons: {
      newJob:
        "Ich habe eine neue Stelle angenommen, die für mich der richtige nächste Schritt ist.",
      growth:
        "Ich habe mich entschieden, den nächsten Schritt in meiner beruflichen Entwicklung zu gehen.",
      relocation: "Ich ziehe um und kann die Stelle deshalb nicht weiterführen.",
      personal: "Ich gehe aus persönlichen Gründen.",
      study: "Ich beginne ein Studium.",
    },
    help: "Gern helfe ich vor meinem Weggang bei der Übergabe, ob mit einer Beschreibung meiner Aufgaben oder bei der Einarbeitung meiner Nachfolge.",
    formal: {
      greeting: "Guten Tag {manager},",
      greetingNoName: "Sehr geehrte Damen und Herren,",
      thanks: "Für die Möglichkeiten in meiner Zeit bei {company} danke ich Ihnen.",
      close: "Ich wünsche Ihnen und dem Team weiterhin viel Erfolg.",
      signOff: "Mit freundlichen Grüßen",
    },
    warm: {
      greeting: "Hallo {manager},",
      greetingNoName: "Hallo zusammen,",
      thanks:
        "Danke für alles in meiner Zeit bei {company}. Ich habe von dir und dem Team viel gelernt und bin dankbar dafür.",
      close: "Ich hoffe, wir bleiben in Kontakt.",
      signOff: "Viele Grüße",
    },
  },
  twoWeeks: {
    meta: {
      title: "Kündigungsschreiben mit Frist, kostenlos",
      description:
        "Schreib dein Kündigungsschreiben mit Frist in einer Minute: der letzte Tag steht zwei Wochen voraus, Ton wählen, kopieren. Kostenlos, ohne Konto, ohne KI.",
    },
    title: "Deine Kündigung mit Frist,",
    titleEm: "in einer Minute geschrieben.",
    intro:
      "Dein letzter Tag steht zunächst zwei Wochen ab heute. Passe ihn an deine Frist an, gib Stelle und Firma ein, wähle einen Ton und kopiere ein kurzes, höfliches Schreiben.",
    faq: {
      what: {
        question: "Reichen zwei Wochen Kündigungsfrist?",
        answer:
          "In Deutschland meist nicht: Ohne Regelung gelten vier Wochen zum 15. oder Monatsende, und in der Probezeit oft zwei Wochen. Prüf deinen Vertrag und trag dein echtes Datum ein.",
      },
      immediate: {
        question: "Kann ich sofort gehen?",
        answer:
          'Eine fristlose Kündigung braucht einen wichtigen Grund. Sonst kannst du "so bald wie möglich" ankreuzen: Das Schreiben kündigt dann zum nächstmöglichen Zeitpunkt, oder ihr vereinbart einen Aufhebungsvertrag.',
      },
    },
  },
  faqTitle: "Ein Kündigungsschreiben schreiben",
  faq: {
    include: {
      question: "Was gehört in ein Kündigungsschreiben?",
      answer:
        "Dass du kündigst, welche Stelle und zu welchem Datum. Ein Dank und das Angebot, bei der Übergabe zu helfen, sind nett, aber kein Muss. Halte es kurz.",
    },
    reason: {
      question: "Muss ich einen Grund nennen?",
      answer:
        "Nein. Ein Schreiben ohne Grund ist üblich und völlig in Ordnung. Wenn du einen nennst, dann in einem schlichten Satz und ohne Beschwerden.",
    },
    notice: {
      question: "Welche Kündigungsfrist gilt?",
      answer:
        "Die aus deinem Vertrag oder Tarifvertrag. Ohne Regelung sind es in Deutschland vier Wochen zum 15. oder zum Monatsende. Prüf das, bevor du ein Datum einträgst.",
    },
    send: {
      question: "Wie gebe ich die Kündigung ab?",
      answer:
        "In Deutschland muss sie auf Papier und eigenhändig unterschrieben sein. Eine E-Mail reicht nicht. Druck das Schreiben aus, unterschreib es und lass dir den Empfang bestätigen.",
    },
    stored: {
      question: "Wird mein Schreiben gespeichert?",
      answer:
        "Nein. Das Schreiben entsteht in deinem Browser, und nichts, was du eingibst, verlässt ihn. Du brauchst kein Konto.",
    },
  },
  closing: {
    otto: "Otto, der Otter, liest einen Lebenslauf",
    title: "Noch keinen neuen Job? Sieh Jobs, die zu deinem Lebenslauf passen.",
    cta: "Jobs ansehen, die zu deinem Lebenslauf passen",
    note: "Otto findet jeden Tag Jobs, die zu deinem Lebenslauf passen.",
  },
} satisfies Translation<Messages["resignationLetter"]>;
