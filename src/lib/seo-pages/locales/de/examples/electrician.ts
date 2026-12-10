import type { ExampleWords } from "../../../examples";

export const electrician: ExampleWords<"electrician"> = {
  role: "Elektriker",
  card: "Verkabelte Projekte, bestandene Abnahmen und weniger Stillstand, vom Azubi zum Gesellen.",
  description:
    "Lebenslauf-Beispiel für Elektriker mit Zahlen zu Gewerbeprojekten, Abnahmen und Stillstand, dazu die gefragten NEC-, SPS- und Sicherheitskenntnisse.",
  intro:
    "Die meisten Lebensläufe von Elektrikern sagen dasselbe: Leitungen verlegt, Pläne gelesen, Vorschriften eingehalten. Ein Bauleiter, der für das nächste Projekt einstellt, will wissen, welche Arbeiten du geführt hast, wie groß sie waren und ob sie die Abnahme bestanden haben. Dieses Beispiel zählt Projekte, Abnahmen und Stillstandszeiten.",
  person:
    "Tyler ist erfunden: ein lizenzierter Elektriker (Journeyman) mit 10 Jahren, vom Azubi auf Gewerbebaustellen bis zur Werksinstandhaltung in Fort Worth. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als Elektriker",
    basics: {
      headline: "Lizenzierter Elektriker (Journeyman), Gewerbe und Industrie",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Lizenzierter Elektriker mit 10 Jahren im gewerblichen Bau und in der Werksinstandhaltung. Liest die Pläne, verdrahtet nach dem NEC, den die Stadt vorschreibt, und hält Produktionslinien mit weniger ungeplanten Stopps am Laufen.",
    experience: [
      {
        title: "Elektriker in der Instandhaltung",
        bullets: [
          "Ungeplanten elektrischen Stillstand an 14 Spritzgusslinien durch Thermografie und Motorprüfungen im Wartungsplan von 31 auf 12 Stunden pro Quartal gesenkt.",
          "Motorsteuerungen neu verdrahtet und 22 verschlissene Starter durch Frequenzumrichter ersetzt, was den Energieverbrauch der Kühlpumpen um 18 % senkte.",
          "Einen wiederkehrenden SPS-Fehler bis zu einer losen Erdung in einem Feldschrank verfolgt und so 40 Fehlauslösungen pro Monat an der Verpackungslinie beendet.",
          "6 Bediener in Freischalten und Sichern (LOTO) für Elektroarbeiten geschult, ohne einen meldepflichtigen Unfall in 3 Jahren.",
        ],
      },
      {
        title: "Elektriker (Journeyman)",
        bullets: [
          "Ein 4-köpfiges Team bei der Verkabelung eines dreistöckigen Ärztehauses mit 60.000 Quadratfuß geführt, das jede städtische Abnahme beim ersten Termin bestand.",
          "9.000 Fuß EMT- und Stahlrohr für den Ausbau einer Lagerhalle gebogen und verlegt und 6 Tage vor dem Zeitplan fertig geworden.",
        ],
      },
      {
        title: "Auszubildender Elektriker",
        bullets: [
          "8.000 betreute Stunden auf 25 Laden- und Bürobaustellen gesammelt, von der Rohinstallation bis zum Anschluss der Verteiler.",
          "300 Stromkreise für die Sanierung einer Schule eingezogen und beschriftet, sodass das Team die Feininstallation 2 Tage früher abschloss.",
        ],
      },
    ],
    education: [{ degree: "Zertifikat", field: "Elektrotechnik" }],
    skills: [
      {
        label: "Elektrotechnik",
        items: [
          "NEC",
          "Pläne lesen",
          "Rohrbiegen",
          "Motorsteuerung",
          "Frequenzumrichter",
          "SPS (PLC)",
        ],
      },
      {
        label: "Instandhaltung und Sicherheit",
        items: [
          "Vorbeugende Wartung",
          "Thermografie",
          "Freischalten und Sichern (LOTO)",
          "OSHA 30",
        ],
      },
    ],
    certifications: [
      { name: "Elektriker-Lizenz (Journeyman Electrician License)" },
      { name: "OSHA 30 Stunden, Bau" },
    ],
  },
  lines: [
    {
      weak: "Verantwortlich für die elektrische Instandhaltung im Werk.",
      strong:
        "Ungeplanten elektrischen Stillstand an 14 Spritzgusslinien durch Thermografie und Motorprüfungen im Wartungsplan von 31 auf 12 Stunden pro Quartal gesenkt.",
    },
    {
      weak: "Leitungen und Rohre auf Gewerbebaustellen verlegt.",
      strong:
        "Ein 4-köpfiges Team bei der Verkabelung eines dreistöckigen Ärztehauses mit 60.000 Quadratfuß geführt, das jede städtische Abnahme beim ersten Termin bestand.",
    },
    {
      weak: "Half bei der Fehlersuche an SPS-Anlagen.",
      strong:
        "Einen wiederkehrenden SPS-Fehler bis zu einer losen Erdung in einem Feldschrank verfolgt und so 40 Fehlauslösungen pro Monat an der Verpackungslinie beendet.",
    },
  ],
  skills: [
    { label: "Vorschriften und Pläne" },
    { label: "Steuerungen" },
    { label: "Sicherheit und Wartung" },
  ],
  tips: [
    {
      title: "Sag, welche Arbeiten du gemacht hast",
      text: "Wohnbau, Gewerbe und Industrie verlangen unterschiedliche Kenntnisse. Nenne die Gebäudearten, die Spannungen und die Systeme, etwa Brandmeldeanlagen, Motorsteuerungen oder Hausanschlüsse.",
    },
    {
      title: "Setz die Lizenz nach oben",
      text: "Gib deine Lizenz mit Bundesstaat und Jahr an. Die meisten US-Bundesstaaten lizenzieren Elektriker, manche überlassen das aber den Städten, also schreib die genaue Lizenz und wer sie ausgestellt hat. Bist du noch in der Ausbildung, nenne deine bisherigen Stunden.",
    },
    {
      title: "Zähl Projekte, Abnahmen und Stillstand",
      text: "Verkabelte Fläche, Teamgröße, beim ersten Termin bestandene Abnahmen und Stillstand vorher und nachher. Auf diese Zahlen schaut ein Bauleiter oder Werksleiter.",
    },
  ],
  mistakes: [
    {
      title: "Eine Liste typischer Handwerksaufgaben",
      text: "„Steckdosen gesetzt, Kabel gezogen, Pläne gelesen“ beschreibt jeden Elektriker. Wähle die Projekte, auf die du stolz bist, und sag, wie groß sie waren und wie sie ausgingen.",
    },
    {
      title: "Sicherheit weglassen",
      text: "Baufirmen und Werke achten auf die Sicherheitsbilanz. Ergänze deine OSHA-Karte, die Schulung zu Freischalten und Sichern und jede Zeit ohne Unfall.",
    },
    {
      title: "Die Ausbildung verstecken",
      text: "Deine Ausbildungsjahre sind echte Erfahrung. Führe sie als Stelle auf, mit den gesammelten Stunden und den Arbeiten, nicht nur als Zeile unter Ausbildung.",
    },
  ],
  faq: [
    {
      question: "Was gehört in einen Lebenslauf als Elektriker?",
      answer:
        "Deine Lizenz und der Bundesstaat, die Art von Arbeiten, die du gemacht hast, die Projekte oder Systeme, die du am besten kannst, deine Sicherheitsschulungen und Zahlen zu Projektgröße, Teamgröße und Abnahmen.",
    },
    {
      question: "Soll ich die NEC-Ausgabe nennen, nach der ich arbeite?",
      answer:
        "Das kann helfen. Bundesstaaten und Städte übernehmen unterschiedliche NEC-Ausgaben, oft mit lokalen Änderungen. Wer sagt, dass er nach der Ausgabe seiner Region arbeitet, zeigt, dass er bei Änderungen am Code auf dem Laufenden ist.",
    },
    {
      question: "Wie wechsle ich vom Bau in die Instandhaltung?",
      answer:
        "Stell die Fehlersuche nach vorn: Motoren, Steuerungen, SPS und die Störungen, die du behoben hast. Werke suchen Leute, die ein Problem schnell finden und eine Linie am Laufen halten, also setz diese Zeilen an den Anfang.",
    },
  ],
};
