import type { Messages } from "..";
import type { Translation } from "../../types";

// The "Is this job a scam?" page in German.
export default {
  meta: {
    title: "Ist dieser Job ein Betrug? Gratis-Check",
    description:
      "Füge eine Stellenanzeige oder Recruiter-Nachricht ein und sieh die Warnzeichen falscher Jobs, etwa Gebühren oder Chat-Interviews, und was du prüfst.",
  },
  toolName: "Job-Betrugs-Check von {brand}",
  eyebrow: "Kostenlos, ohne Anmeldung",
  title: "Ist dieser Job",
  titleEm: "ein Betrug?",
  intro:
    "Füge eine Stellenanzeige, ein Angebot oder eine Nachricht ein. Otto markiert die Zeichen, die falsche Jobs gemeinsam haben, und sagt, was du vor einer Antwort prüfen solltest. Alles läuft in deinem Browser.",
  tool: {
    label: "Die Anzeige oder Nachricht",
    placeholder:
      "Füge die ganze Anzeige oder Nachricht ein, mit E-Mail-Adressen und Links:\nGlückwunsch, du bist eingestellt! Schreib unserem HR-Team auf Telegram für dein Starterpaket.",
    hint: "Bis zu {max} Zeichen.",
    privacy: "Geprüft in deinem Browser. Der Text verlässt ihn nie.",
    submit: "Auf Warnzeichen prüfen",
    sample: { try: "Beispiel testen", clear: "Leeren" },
    empty: "Füge eine Anzeige oder Nachricht ein, um sie zu prüfen.",
    result: {
      title: "Was Otto gefunden hat",
      summary: {
        one: "{count} Warnzeichen.",
        other: "{count} Warnzeichen.",
      },
      clean:
        "Keins der typischen Warnzeichen. Das beweist nicht, dass der Job echt ist, also mach trotzdem die Prüfungen unten.",
      found: "Gefunden: {found}",
    },
    flags: {
      money: {
        title: "Verlangt Geld oder Geldbewegungen",
        why: "Echte Arbeitgeber verlangen keine Gebühr für eine Einstellung und schicken dir keinen Scheck, um Ausrüstung zu kaufen. Das ist das sicherste Zeichen für Betrug.",
      },
      personal: {
        title: "Fragt nach Ausweis oder Bankdaten",
        why: "Ein echter Arbeitgeber fragt nach Steuer- und Bankdaten erst nach einem unterschriebenen Vertrag, über sein eigenes System, nie im Chat oder vor einem Gespräch.",
      },
      chat: {
        title: "Wechselt in eine Chat-App",
        why: "Betrüger führen Gespräche über Telegram, WhatsApp oder SMS, um Firmensysteme zu umgehen. Echte Gespräche finden per Anruf mit einer namentlich bekannten Person statt.",
      },
      freeEmail: {
        title: "Nutzt eine kostenlose E-Mail-Adresse",
        why: "Firmen stellen über ihre eigene Domain ein. Schreibt ein Recruiter von Gmail, Outlook oder GMX, frag direkt bei der Firma nach.",
      },
      pay: {
        title: "Verspricht leichtes oder sicheres Geld",
        why: '"Keine Erfahrung nötig" ist bei Einstiegsjobs normal. Zusammen mit hohem oder garantiertem Verdienst ist es ein typischer Köder.',
      },
      urgency: {
        title: "Macht Druck",
        why: "Druck, heute zu starten oder in wenigen Stunden zu antworten, soll dich vom Prüfen abhalten. Ein echtes Angebot kann einen Tag warten.",
      },
      noInterview: {
        title: "Stellt ohne Gespräch ein",
        why: "Echte Arbeitgeber sprechen mit dir, bevor sie dich einstellen. Ein Angebot ohne Gespräch oder Lebenslauf ist ein Warnzeichen.",
      },
      riskyRole: {
        title: "Eine Stelle, die Betrüger oft nutzen",
        why: 'Paketweiterleitung, Testkäufe und "Finanzagenten" dienen oft dazu, gestohlene Ware oder Geld zu bewegen, und du kannst dafür haften.',
      },
    },
    next: {
      title: "Prüf das vor deiner Antwort",
      steps: {
        site: "Such die Stelle auf der Karriereseite der Firma, indem du die Adresse selbst eintippst, nicht über einen Link aus der Anzeige.",
        call: "Ruf die Firma an oder schreib ihr über die Kontaktdaten auf ihrer eigenen Website und frag, ob Stelle und Recruiter echt sind.",
        search: 'Such den Firmennamen zusammen mit "Betrug" oder "Erfahrungen".',
        never:
          "Zahl nie etwas, kauf keine Ausrüstung, lös keinen Scheck für sie ein und gib vor einem unterschriebenen Vertrag keine Ausweis- oder Bankdaten heraus.",
        report:
          "Ist es ein Betrug, melde ihn der Jobbörse und der Polizei, in Deutschland über die Onlinewache deines Bundeslandes.",
      },
    },
    sampleText:
      "Glückwunsch! Nach Prüfung deines Profils bist du als Datenerfasser im Homeoffice sofort eingestellt, ohne Vorstellungsgespräch. Verdiene bis zu 45 € pro Stunde. Kontaktiere unsere Personalabteilung auf Telegram oder unter hr.team.jobs@gmail.com, um heute zu starten. Wir schicken dir einen Scheck, damit du die Ausrüstung kaufen kannst.",
  },
  faqTitle: "Zum Check",
  faq: {
    sure: {
      question: "Kann der Check sicher sagen, ob ein Job falsch ist?",
      answer:
        "Nein. Er findet die Zeichen, die falsche Jobs oft teilen, damit du weißt, was du prüfen solltest. Ein echter Job kann ein Warnzeichen auslösen, ein geschickter Betrug keins. Entscheidend sind die Prüfungen unter dem Ergebnis.",
    },
    looksFor: {
      question: "Wonach sucht der Check?",
      answer:
        "Nach Gebühren, Ausrüstungskäufen, Geschenkkarten, Krypto oder Scheckeinlösungen, nach Fragen zu Ausweis oder Bankdaten, Gesprächen per Chat-App, kostenlosen E-Mail-Adressen, garantiertem oder leichtem Verdienst, Zeitdruck, Einstellung ohne Gespräch und Stellen wie Paketweiterleitung.",
    },
    common: {
      question: "Was ist der häufigste Job-Betrug?",
      answer:
        'Ein falsches Angebot für Homeoffice nach einem "Gespräch" per Chat-App, danach ein Scheck für Ausrüstung. Der Scheck platzt, nachdem du Geld an den "Händler" geschickt hast.',
    },
    paid: {
      question: "Ich habe schon gezahlt oder Daten geteilt. Was jetzt?",
      answer:
        "Melde dich sofort bei deiner Bank, um Zahlungen zu stoppen oder zurückzuholen, ändere geteilte Passwörter und erstatte Anzeige bei der Polizei.",
    },
    stored: {
      question: "Wird der eingefügte Text gespeichert?",
      answer:
        "Nein. Der Check läuft in deinem Browser, und der Text verlässt ihn nie. Du brauchst kein Konto.",
    },
  },
  closing: {
    otto: "Otto, der Otter, liest einen Lebenslauf",
    title: "Unsicher bei einer Anzeige? Sieh dein Match beim Lesen.",
    cta: "Otto zu Chrome hinzufügen",
    note: "Die Erweiterung zeigt dein Match bei jeder Stellenanzeige und füllt die Bewerbung aus.",
  },
} satisfies Translation<Messages["scamCheck"]>;
