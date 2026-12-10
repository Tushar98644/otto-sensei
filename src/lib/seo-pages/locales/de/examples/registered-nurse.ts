import type { ExampleWords } from "../../../examples";

export const registeredNurse: ExampleWords<"registered-nurse"> = {
  role: "Pflegefachkraft",
  card: "Sichere Pflege in Zahlen: Patienten pro Schicht, Stürze, Wiederaufnahmen und die Station dahinter.",
  description:
    "Lebenslauf-Beispiel für Pflegefachkräfte (RN) mit Zahlen zu Patienten pro Schicht, Stürzen und Entlassung, dazu Lizenz, EHR und BLS, die Anzeigen fordern.",
  intro:
    "Die meisten Lebensläufe in der Pflege listen dieselben Aufgaben: Assessments, Medikamente, Dokumentation. Wer einstellt, weiß längst, was eine Pflegefachkraft tut. Gesucht werden deine Station, deine Patientenzahl, deine Lizenz und was sicherer oder besser wurde, während du dort warst. Dieses Beispiel zeigt all das.",
  person:
    "Grace ist erfunden: eine Pflegefachkraft mit 7 Jahren auf einer chirurgisch-internistischen Station und einer Intermediate-Care-Station in Omaha, heute Schichtleitung. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als Pflegefachfrau",
    basics: {
      headline: "Pflegefachfrau (RN), BSN, PCCN",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Pflegefachfrau mit 7 Jahren in chirurgisch-internistischer Pflege und Intermediate Care in einem Krankenhaus mit 300 Betten, heute Schichtleitung auf einer Station mit 32 Betten. Bekannt für ruhige Schichten, klare Übergaben und Patienten, die ihren Pflegeplan verstanden haben, wenn sie nach Hause gehen.",
    experience: [
      {
        title: "Schichtleitung, Intermediate Care",
        bullets: [
          "Leitung von 12-Stunden-Schichten auf einer IMC-Station mit 32 Betten, mit Patientenzuteilung für 9 Pflegefachkräfte und 4 Pflegehelfer in sicheren Schlüsseln.",
          "Patientenstürze auf der Station durch stündliche Runden und Prüfung der Bettalarme bei jeder Schichtbesprechung von 11 pro Jahr auf 4 gesenkt.",
          "14 neu examinierte Pflegefachkräfte als Praxisanleiterin durch 12-wöchige Einarbeitungen begleitet, von denen 13 nach dem ersten Jahr noch auf der Station waren.",
          "Mit 2 Kolleginnen ein Projekt zur Übergabe am Patientenbett geleitet, das vergessene Punkte in Audits von 22 % auf 6 % senkte.",
        ],
      },
      {
        title: "Pflegefachfrau, chirurgisch-internistische Station",
        bullets: [
          "5 bis 6 erwachsene Patienten pro Schicht nach Operationen versorgt, mit intravenöser Medikamentengabe und Versorgung von Wunden, Drainagen und Schmerzplänen.",
          "Mit der Praxisanleiterin der Station ein einseitiges Entlassungsblatt für Patienten mit Herzinsuffizienz geschrieben, das die 30-Tage-Wiederaufnahmen von 19 % auf 13 % senken half.",
        ],
      },
      {
        title: "Bezahlte Pflegepraktikantin",
        bullets: [
          "Vitalzeichen erhoben und die tägliche Pflege von 20 Langzeitbewohnern pro Schicht begleitet, dabei 3 frühe Sepsis-Zeichen an die Schichtleitung gemeldet.",
          "Materiallager auf 2 Fluren mit einer Mindestbestandsliste neu geordnet, was die Wochenendgänge zum Zentrallager von etwa 8 auf 2 senkte.",
        ],
      },
    ],
    education: [{ degree: "BSN", field: "Pflege" }],
    skills: [
      {
        label: "Klinik",
        items: [
          "Pflegeassessment",
          "Medikamentengabe",
          "Infusionstherapie",
          "Wundversorgung",
          "Telemetrie",
          "Patientenschulung",
        ],
      },
      { label: "Systeme", items: ["Epic", "Pyxis", "Microsoft Office"] },
      { label: "Führung", items: ["Schichtleitung", "Praxisanleitung", "Personaleinsatzplanung"] },
    ],
    certifications: [
      { name: "Registered Nurse (RN), Lizenz für mehrere Bundesstaaten" },
      { name: "Progressive Care Certified Nurse (PCCN)" },
      { name: "BLS und ACLS Provider" },
    ],
  },
  lines: [
    {
      weak: "Verantwortlich für die Patientenversorgung auf einer vollen Station.",
      strong:
        "5 bis 6 erwachsene Patienten pro Schicht nach Operationen versorgt, mit intravenöser Medikamentengabe und Versorgung von Wunden, Drainagen und Schmerzplänen.",
    },
    {
      weak: "Half, Stürze auf der Station zu senken.",
      strong:
        "Patientenstürze auf der Station durch stündliche Runden und Prüfung der Bettalarme bei jeder Schichtbesprechung von 11 pro Jahr auf 4 gesenkt.",
    },
    {
      weak: "Neue Pflegekräfte eingearbeitet.",
      strong:
        "14 neu examinierte Pflegefachkräfte als Praxisanleiterin durch 12-wöchige Einarbeitungen begleitet, von denen 13 nach dem ersten Jahr noch auf der Station waren.",
    },
  ],
  skills: [
    { label: "Klinische Pflege" },
    { label: "Dokumentation und Sicherheit" },
    { label: "Lizenzen" },
  ],
  tips: [
    {
      title: "Nenne Station und Patientenzahl",
      text: "Chirurgie oder Innere, Intensiv, IMC, Notaufnahme oder Kreißsaal, die Bettenzahl und wie viele Patienten du pro Schicht hattest. Eine Stationsleitung liest das zuerst, um zu sehen, ob du auf ihre Station passt.",
    },
    {
      title: "Setz deine Lizenz nach oben",
      text: "Nenne die RN-Lizenz mit dem Bundesstaat und sag, ob es eine Compact-Lizenz für mehrere Bundesstaaten ist. Ergänze BLS, ACLS oder PALS mit Jahr und jede Fachzertifizierung wie PCCN oder CCRN.",
    },
    {
      title: "Zeig Qualitätsarbeit, nicht nur Aufgaben",
      text: "Stürze, Dekubitus, Wiederaufnahmen, Übergabe-Audits und Patientenbefragungen sind die Maßstäbe einer Station. Wenn ein Projekt, an dem du mitgewirkt hast, einen davon bewegt hat, nenne vorher und nachher.",
    },
  ],
  mistakes: [
    {
      title: "Jede Fähigkeit aus der Ausbildung",
      text: "Vitalzeichen messen und dokumentieren kann jede RN. Behalte die Fähigkeiten, die zur gewünschten Station passen, etwa Telemetrie, Thoraxdrainagen oder Vakuumtherapie.",
    },
    {
      title: "Schichtleitung und Praxisanleitung weglassen",
      text: "Schichten leiten, Auszubildende anleiten und in einem Stationsgremium sitzen ist Führung. Das zählt, wenn du dich als Schichtleitung oder auf einer Fachstation bewirbst, also gib jedem eine Zeile.",
    },
    {
      title: "Patientendaten im Lebenslauf",
      text: "Nenne nie einen Patienten und keine Details, über die man ihn erkennen könnte. Sprich von Gruppen und Zahlen, etwa Patienten pro Schicht oder Wiederaufnahmeraten.",
    },
  ],
  faq: [
    {
      question: "Was gehört in den Lebenslauf einer Pflegefachkraft?",
      answer:
        "Deine RN-Lizenz mit Bundesstaat, dein Abschluss (ADN oder BSN), die Stationen und Fachbereiche, in denen du gearbeitet hast, deine Patientenzahl, dein EHR-System und Zertifikate wie BLS und ACLS.",
    },
    {
      question: "Wie schreibt eine frisch examinierte Pflegefachkraft ihren Lebenslauf?",
      answer:
        "Beginne mit deinem Abschluss, deinem NCLEX-RN-Ergebnis oder dem Prüfungstermin und deinen klinischen Einsätzen mit Station und Stunden. Ergänze jede Arbeit als Pflegehelferin, Praktikantin oder Assistenz, denn sie zeigt, dass du den Stationsalltag schon kennst.",
    },
    {
      question: "Soll ich eine Compact-Lizenz für mehrere Bundesstaaten angeben?",
      answer:
        "Ja. Schreib den ausstellenden Bundesstaat dazu und dass sie für mehrere Bundesstaaten gilt. Stellen in der Reisepflege und der Telemedizin fragen oft danach. Prüfe bei einem Umzug die Regeln des Nurse Licensure Compact, denn dein Wohnsitzstaat bestimmt, welche Lizenz du hast.",
    },
  ],
};
