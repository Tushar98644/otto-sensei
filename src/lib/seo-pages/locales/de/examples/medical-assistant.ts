import type { ExampleWords } from "../../../examples";

export const medicalAssistant: ExampleWords<"medical-assistant"> = {
  role: "Medizinische Fachangestellte (MFA)",
  card: "Vorbereitete Patienten, Blutentnahmen und volle Terminkalender, am Empfang und im Behandlungsraum.",
  description:
    "Lebenslauf-Beispiel für MFA mit Zahlen zu Patienten, Blutentnahmen und Terminen, dazu die EHR-, EKG- und CMA-Kenntnisse, die Praxen in Anzeigen fordern.",
  intro:
    "Medizinische Fachangestellte arbeiten auf beiden Seiten einer Praxis: Sie bereiten Patienten vor, nehmen Blut ab und geben Spritzen im Behandlungsraum, vergeben Termine und prüfen Versicherungen am Empfang. Ein starker Lebenslauf sagt, welche Seite du kennst, wie viele Patienten am Tag du betreust und was dank dir besser lief.",
  person:
    "Alicia ist erfunden: eine zertifizierte medizinische Fachangestellte mit 5 Jahren in einer Hausarztpraxis und einer Notfallpraxis in Tucson. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als Medizinische Fachangestellte",
    basics: {
      headline: "Zertifizierte Medizinische Fachangestellte (CMA)",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Zertifizierte MFA mit 5 Jahren in Allgemeinmedizin und Notfallversorgung, zweisprachig in Englisch und Spanisch. Hält die Behandlungsräume im Takt, die Akten vollständig und Patienten im Klaren über den nächsten Schritt.",
    experience: [
      {
        title: "Leitende MFA",
        bullets: [
          "Vorbereitung von 28 bis 32 Patienten am Tag für 2 Ärzte, mit Vitalzeichen, Anamnese und Medikamentenliste in eClinicalWorks, bevor der Arzt hereinkommt.",
          "Blutentnahmen und Schnelltests bei etwa 25 Patienten am Tag durchgeführt, mit nur 2 Wiederholungen in 6 Monaten nach Überprüfung von Röhrchenfolge und Etiketten.",
          "Checkliste vor Jahres-Check-ups eingeführt, die den Anteil der Akten mit aktuellen Vorsorgeuntersuchungen von 61 % auf 84 % hob.",
          "6 neue MFA mit einem 3-wöchigen Begleitplan in Patientenvorbereitung, Injektionen und EKG eingearbeitet.",
        ],
      },
      {
        title: "Medizinische Fachangestellte",
        bullets: [
          "12-Kanal-EKGs, Strep- und Grippetests und Verbände für bis zu 60 Patienten ohne Termin pro Schicht durchgeführt.",
          "Versicherung jedes Patienten am Wochenende am Empfang geprüft und so Ablehnungen von Abrechnungen wegen fehlender Leistungsberechtigung von 9 % auf 3 % gesenkt.",
        ],
      },
    ],
    education: [{ degree: "Diplom", field: "Medizinische Assistenz" }],
    skills: [
      {
        label: "Klinik",
        items: ["Vitalzeichen", "Blutentnahme", "Injektionen", "12-Kanal-EKG", "Schnelltests"],
      },
      {
        label: "Empfang",
        items: [
          "Terminvergabe",
          "Versicherungsprüfung",
          "ICD-10-Kodierung",
          "eClinicalWorks",
          "Epic",
        ],
      },
      { label: "Sprachen", items: ["Englisch", "Spanisch"] },
    ],
    certifications: [{ name: "Certified Medical Assistant (CMA)" }, { name: "BLS Provider" }],
  },
  lines: [
    {
      weak: "Vitalzeichen gemessen und Patienten für den Arzt vorbereitet.",
      strong:
        "Vorbereitung von 28 bis 32 Patienten am Tag für 2 Ärzte, mit Vitalzeichen, Anamnese und Medikamentenliste in eClinicalWorks, bevor der Arzt hereinkommt.",
    },
    {
      weak: "Zuständig für die Prüfung der Versicherungen.",
      strong:
        "Versicherung jedes Patienten am Wochenende am Empfang geprüft und so Ablehnungen von Abrechnungen wegen fehlender Leistungsberechtigung von 9 % auf 3 % gesenkt.",
    },
    {
      weak: "Unterstützung bei der Einarbeitung neuer Mitarbeitender.",
      strong:
        "6 neue MFA mit einem 3-wöchigen Begleitplan in Patientenvorbereitung, Injektionen und EKG eingearbeitet.",
    },
  ],
  skills: [{ label: "Klinik" }, { label: "Empfang" }, { label: "Sicherheit und Datenschutz" }],
  tips: [
    {
      title: "Sag, welche Seite der Praxis du kennst",
      text: "Behandlungsraum, Empfang oder beides. Praxen stellen oft für eine Seite ein, und eine gemischte Rolle solltest du klar in Überschrift oder Profil nennen.",
    },
    {
      title: "Zähl deinen Tag",
      text: "Vorbereitete Patienten, Blutentnahmen, EKGs, Injektionen oder Anrufe am Tag. Das Volumen zeigt einer Praxisleitung, dass du mit ihrem Terminplan Schritt hältst.",
    },
    {
      title: "Nenne das EHR beim Namen",
      text: "Epic, eClinicalWorks, athenahealth oder ein anderes System. Ein neues EHR zu lernen dauert, deshalb achten Praxen auf Übereinstimmung.",
    },
  ],
  mistakes: [
    {
      title: "Details zur Zertifizierung weglassen",
      text: "Schreib den vollen Namen und die ausstellende Stelle, etwa CMA (AAMA), RMA (AMT) oder CCMA (NHA), mit Jahr. Viele Arbeitgeber verlangen eine, auch wo der Bundesstaat es nicht tut.",
    },
    {
      title: "Klinische Aufgaben ohne Umfeld",
      text: "Blut abnehmen in einer vollen Notfallpraxis ist etwas anderes als in einer ruhigen Facharztpraxis. Nenne die Art der Praxis und wie viele Patienten du gesehen hast.",
    },
    {
      title: "Eine zweite Sprache verstecken",
      text: "Wer Patienten auf Spanisch, Vietnamesisch oder in einer anderen Sprache betreuen kann, ist in vielen Praxen gefragt. Schreib die Sprache ins Profil und zu den Kenntnissen.",
    },
  ],
  faq: [
    {
      question: "Was gehört in den Lebenslauf einer MFA?",
      answer:
        "Deine Zertifizierung, deine Ausbildung, die Praxisarten, in denen du gearbeitet hast, Patienten pro Tag, klinische Kenntnisse wie Blutentnahme und EKG, Kenntnisse am Empfang und dein EHR.",
    },
    {
      question: "Brauchen Medical Assistants in den USA eine Zertifizierung?",
      answer:
        "Die meisten Bundesstaaten vergeben keine Lizenz für Medical Assistants, aber viele Arbeitgeber bevorzugen oder verlangen eine Zertifizierung wie CMA, RMA oder CCMA. Manche Bundesstaaten erlauben Aufgaben wie Injektionen oder Röntgen nur mit bestimmter Ausbildung, also prüfe die Regeln deines Bundesstaats.",
    },
    {
      question: "Wie schreibe ich einen MFA-Lebenslauf ohne Erfahrung?",
      answer:
        "Beginne mit deiner Ausbildung und dem Praktikum: die Praxis, die Stunden und die Tätigkeiten, die du an echten Patienten geübt hast. Ergänze Arbeit im Kundenservice oder am Empfang, denn Praxen schätzen das.",
    },
  ],
};
