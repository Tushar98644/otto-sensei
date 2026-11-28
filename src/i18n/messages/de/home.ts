import type { Messages } from "..";
import type { Translation } from "../../types";

// The home page, in German.
export default {
  meta: {
    title: "Kostenloser ATS-Lebenslauf-Check und -Generator mit KI",
    description:
      "Kostenloser ATS-Lebenslauf-Check und -Generator mit KI-Hilfe von Otto, dazu Jobs passend zu deinem Lebenslauf, Bewerbungstracking, Interviewvorbereitung und eine Portfolio-Website.",
  },
  cta: {
    check: "Lebenslauf prüfen",
    continueWith: "Weiter mit {title}",
  },
  hero: {
    title: "Dein Lebenslauf,",
    titleEm: "wie <b>Software ihn liest</b>",
    lead: "Behebe die Probleme mit Ottos Hilfe und sieh dann {count} offene Jobs, sortiert für dich.",
    leadNoCount:
      "Behebe die Probleme mit Ottos Hilfe und sieh dann offene Jobs, sortiert für dich.",
    screenAlt:
      "Ottos Check von Maya Chens Lebenslauf: zwei Warnungen zuerst, ein zweispaltiges Layout und ein Bild, jeweils mit Grund.",
    noSignup: "Kostenlos, ohne Anmeldung. Deine Datei wird gelesen und dann gelöscht.",
    another: "Oder <link>prüfe eine andere Datei</link>. Sie wird gelesen und dann gelöscht.",
    jobPost: "Du hast eine Stellenanzeige? <link>Prüfe, wie gut du passt</link>",
  },
  upload: {
    opening: "{name} wird im Studio geöffnet.",
    oneFile: "Wähle immer nur eine Datei.",
    problems: {
      unsupported: "Dieser Dateityp wird nicht unterstützt.",
      unsupportedKinds:
        "Dieser Dateityp wird nicht unterstützt. Wähle eine Datei im Format {kinds}.",
      kinds: "{first} oder {last}",
      empty: "Diese Datei ist leer. Wähle eine andere.",
      tooBig: "Diese Datei ist zu groß. Das Limit liegt bei {limit}.",
    },
    drop: "Zieh deinen Lebenslauf hierher, um ihn zu prüfen",
    formats: "PDF oder Word (.docx), bis {size}",
  },
  features: {
    proIncluded: "Enthalten in {pro} und {max}",
    chrome: "Otto für Chrome",
    chromeSoon: "Otto für Chrome, bald verfügbar",
    newTab: "(öffnet in neuem Tab)",
    check: {
      title: "Spalten können durcheinanderbringen, was Software liest",
      text: "Lade eine PDF- oder Word-Datei hoch und sieh den reinen Text, den Bewerbungssoftware herausliest, mit einem Grund für jede Prüfung.",
      see: "Was du siehst",
      reads: "Was die Software liest",
      seeAlt:
        "Maya Chens zweispaltiger Lebenslauf als PDF: Skills, Sprachen und Ausbildung links, ihre Jobs rechts.",
      readsAlt:
        "Derselbe Lebenslauf, wie Bewerbungssoftware ihn liest: Die Skills der linken Spalte laufen in die Zeilen ihrer Jobs.",
      link: "Wie Bewerbungssoftware einen Lebenslauf liest",
    },
    lineFix: {
      title: "Schwache Zeilen mit deinen eigenen Fakten verbessern",
      text: "Otto zeigt, was an einer Zeile schwach ist, und fragt nach dem fehlenden Fakt. Dann schreibt er sie aus deiner Antwort neu, und du behältst, bearbeitest oder überspringst sie.",
      fact: "{fixes} Verbesserungen im Monat kostenlos mit einem Konto",
      answeredAlt:
        "Otto fragt, wie viele Kunden die Person bedient hat; die Antwort: 'About 150 a day'.",
      resultAlt:
        "Ottos Fassung der Zeile aus dieser Antwort: 'Served about 150 customers daily, making every smoothie to order and keeping service fast through weekend rush periods'.",
      link: "Probier es mit deinem Lebenslauf",
    },
    jobs: {
      title: "{count} offene Jobs, sortiert nach deinem Lebenslauf",
      titleNoCount: "Offene Jobs, sortiert nach deinem Lebenslauf",
      text: "Otto liest jeden Tag Karriereseiten von Unternehmen und öffentliche Job-Feeds und sortiert die Jobs aus deinem Berufsfeld. Ein kostenloses Konto zeigt deine besten {free}; Pro zeigt jeden Treffer.",
      link: "Meine passenden Jobs finden",
    },
    match: {
      title: "Deine Übereinstimmung, direkt auf der Stellenanzeige",
      text: "Auf LinkedIn, Indeed und Karriereseiten zeigt Otto, welche Skills aus der Anzeige dein Lebenslauf hat und welche fehlen. Kostenlos mit einem Konto, und die Anzeige verlässt nie deinen Browser.",
      alt: "Otto für Chrome neben einer Anzeige für Senior Product Designer auf LinkedIn, mit den Skills, die der Lebenslauf hat, und denen, die fehlen.",
      link: "Zu Chrome hinzufügen",
    },
    fill: {
      title: "Bewerbungsformulare ausgefüllt, nicht abgeschickt",
      text: "Auf Greenhouse, Lever, Ashby und Workday trägt Otto deine Angaben aus Lebenslauf und gespeicherten Antworten ein und hängt deinen Lebenslauf an. Du prüfst jede Antwort und klickst selbst auf Absenden.",
      alt: "Ein Greenhouse-Formular mit Maya Chens Angaben und Lebenslauf. Ottos Panel meldet 13 ausgefüllte Felder, lässt Fragen zur Selbstauskunft offen und bittet sie, jede Antwort zu prüfen und selbst abzusenden.",
    },
    inbox: {
      title: "Job-E-Mails verschieben die Karten auf deinem Board",
      text: "Richte einen Gmail-Filter ein, der Job-E-Mails an Otto weiterleitet. Ein Dankeschön fügt den Job hinzu, eine Einladung verschiebt ihn zu den Interviews, und eine Absage schließt ihn.",
      alt: "Maya Chens Bewerbungs-Board nach ihren Job-E-Mails: Quill ist mit dem Termin aus der Einladung bei den Interviews, Northwind ist abgesagt.",
      link: "So funktioniert der Tracker",
    },
    interview: {
      title: "Ein Vorbereitungspaket für jedes Interview",
      text: "Otto liest die Stellenanzeige und deinen Lebenslauf und schreibt dann die wahrscheinlichen Fragen und Geschichten aus deinen eigenen Zeilen. Übe laut, mit Otto als Interviewer.",
      link: "Mehr zur Interviewvorbereitung",
    },
    portfolio: {
      title: "Eine Portfolio-Website, keine Lebenslauf-Webseite",
      text: "Wähle eins von {count} Designs, und Otto füllt es mit deinen Projekten, Stationen und Links. Wir hosten es unter ottosensei.com/p/dein-name.",
      paperAlt:
        "Maya Chens Portfolio im Design Paper: ihr Name in Marker über einem Fuchs am Meer.",
      gazetteAlt:
        "Dasselbe Portfolio im Design Gazette, gesetzt wie eine alte Zeitung: The Daily Chen.",
      link: "Mein Portfolio erstellen",
    },
  },
  wontDo: {
    title: "Was Otto nicht tut",
    pledges: {
      score: {
        claim: "Eine Punktzahl erfinden.",
        reason: "Du bekommst klare Prüfungen mit Begründung, keine rätselhafte Zahl von 100.",
      },
      numbers: {
        claim: "Deine Zahlen erfinden.",
        reason:
          "Otto fragt nach deinen echten Zahlen und Ergebnissen, und du bestätigst jede Änderung.",
      },
      download: {
        claim: "Geld für den Download verlangen.",
        reason:
          "Bearbeite und lade so viele PDFs herunter, wie du willst. Keine Bezahlschranke beim letzten Schritt.",
      },
      file: {
        claim: "Deine Datei behalten.",
        reason:
          "Wir lesen deinen Upload, um den Text zu bekommen, und verwerfen ihn dann. Deine Lebensläufe bleiben in deinem Browser, außer du meldest dich an, um sie zu sichern. <link>So gehen wir mit Daten um</link>",
      },
    },
  },
  pricingTeaser: {
    title: "Die Grundlagen sind kostenlos.",
    titleEm: "Mehr, wenn die Jobsuche Fahrt aufnimmt.",
    free: "<b>{plan}:</b> Prüfe, verbessere und lade {resumes} als PDF herunter, mit {fixes} Zeilenkorrekturen pro Monat von Otto.",
    pro: "<b>{plan}, {price} pro Monat:</b> Anpassen, Anschreiben, alle passenden Jobs, bis zu {resumes} und {applications}. {close}",
    resumes: { one: "{count} Lebenslauf", other: "{count} Lebensläufe" },
    trackedApplications: {
      one: "{count} verfolgte Bewerbung",
      other: "{count} verfolgte Bewerbungen",
    },
    trial: "Teste {days} Tage für {price}.",
    link: "Preise ansehen",
  },
  faq: {
    title: "Bevor du startest",
    applications: { one: "{count} Bewerbung", other: "{count} Bewerbungen" },
    items: {
      free: {
        question: "Ist der Download wirklich kostenlos?",
        answer:
          "Ja. Bearbeiten, Recruiter-Prüfungen und PDF-Downloads sind kostenlos, ohne Bezahlschranke beim letzten Schritt, und Free enthält {fixes} Zeilenkorrekturen pro Monat mit Otto. Pro und Max bringen den Rest von Ottos KI-Hilfe, mehr Formate, mehr Lebensläufe und zusätzlich Word-Downloads.",
      },
      ats: {
        question: "Was ist ein ATS?",
        answer:
          "Ein Bewerbermanagementsystem (Applicant Tracking System): die Software, mit der die meisten Arbeitgeber Bewerbungen sammeln und sortieren. Es liest den Text in deiner Datei, und aufwendige Layouts können ihn durcheinanderbringen. Otto zeigt dir genau, was es liest.",
      },
      invent: {
        question: "Erfindet Otto Dinge in meinem Lebenslauf?",
        answer:
          "Nein. Otto fragt dich nach Fakten wie Zahlen und Ergebnissen und nutzt nur, was du ihm sagst. Du prüfst jede Änderung, bevor sie in deinen Lebenslauf kommt.",
      },
      talk: {
        question: "Kann ich sprechen statt tippen?",
        answer:
          "Ja. Die Felder, in die du für Otto schreibst, haben ein Mikrofon, auch bei Ottos Fragen, wenn er eine Zeile verbessert. Drück darauf und sprich, und drück noch einmal, wenn du fertig bist. Das funktioniert in jedem modernen Browser. In manchen Browsern wie Brave und Firefox musst du angemeldet sein. Otto behält nur den Text.",
      },
      account: {
        question: "Brauche ich ein Konto?",
        answer:
          "Nicht zum Prüfen, Bearbeiten oder Herunterladen. Backups und Ottos {fixes} Zeilenkorrekturen pro Monat brauchen ein kostenloses Konto: Melde dich mit Google oder einem 6-stelligen Code per E-Mail an, ohne Passwort. Der Rest von Ottos KI-Hilfe, die volle Liste passender Jobs (Free zeigt deine {matches} besten) und das Verfolgen von mehr als {applications} gibt es mit {pro}. {trialHeadline}: {trialSentence}",
      },
      data: {
        question: "Wo werden meine Daten gespeichert?",
        answer:
          "Deine Lebensläufe werden in deinem Browser gespeichert. Wenn du dich anmeldest, speichern wir zusätzlich ein Backup, damit du sie auf jedem Gerät öffnen kannst. Hochgeladene Dateien lesen wir, um den Text zu bekommen, und verwerfen sie dann. Details stehen in unserer <link>Datenschutzerklärung</link>.",
      },
      cancel: {
        question: "Kann ich jederzeit kündigen?",
        answer:
          "Ja. Kündige deinen Tarif auf deiner Kontoseite, wann immer du willst. Du behältst ihn bis zum Ende des bezahlten Zeitraums und zahlst danach nichts mehr.",
      },
      anyJob: {
        question: "Funktioniert es für jeden Job?",
        answer:
          "Ja, vom ersten Job bis zu Senior-Rollen, in jedem Bereich. Das Anpassen funktioniert mit jeder Stellenanzeige, die du einfügst. Otto liest Lebensläufe auf Englisch am besten. Die <link>Lebenslauf-Beispiele</link> zeigen {count} Jobs, von Berufseinsteigern bis zum Vertrieb.",
      },
    },
  },
  finalCta: {
    otto: "Otto, der Otter, liest einen Lebenslauf",
    title: "Sieh, was die Software sieht.",
  },
} satisfies Translation<Messages["home"]>;
