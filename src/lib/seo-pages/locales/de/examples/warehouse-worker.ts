import type { ExampleWords } from "../../../examples";

export const warehouseWorker: ExampleWords<"warehouse-worker"> = {
  role: "Lagermitarbeiter",
  card: "Pickleistung, Genauigkeit und eine saubere Sicherheitsbilanz, von der Rampe zum Stapler.",
  description:
    "Lebenslauf-Beispiel für Lagermitarbeiter mit Zeilen zu Pickleistung, Genauigkeit und Sicherheit, dazu gefragte Stapler-, Scanner- und Versandkenntnisse.",
  intro:
    "Lager messen fast alles, was ein Lagermitarbeiter tut: Einheiten pro Stunde, Genauigkeit, entladene Trailer, Tage ohne Unfall. Ein Lager-Lebenslauf mit diesen Zahlen liest sich wie ein guter Schichtbericht. Dieses Beispiel führt von der Warenannahme an der Rampe zur Kommissionierung und zum Stapler in einem großen Fulfillment-Center.",
  person:
    "Jamal ist erfunden: ein Lagermitarbeiter mit 5 Jahren in Distributions- und Fulfillment-Centern in Memphis. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als Lagermitarbeiter",
    basics: {
      headline: "Lagermitarbeiter mit Staplerschulung",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Lagermitarbeiter mit 5 Jahren in Warenannahme, Kommissionierung und Staplerarbeit in Distributionszentren. Hält eine hohe Pickleistung ohne Abstriche bei der Genauigkeit und hat auf jedem Gerät eine saubere Sicherheitsbilanz.",
    experience: [
      {
        title: "Lagermitarbeiter",
        bullets: [
          "Kommissionierung von 140 bis 160 Einheiten pro Stunde mit RF-Scanner bei 99,8 % Genauigkeit in einem Fulfillment-Center mit 600.000 Quadratfuß.",
          "Bewegung von 60 bis 80 Paletten pro Schicht mit Schubmaststapler und Frontstapler, ohne Sicherheitsvorfall in 3 Jahren.",
          "12 neue Kollegen in Scanner-Kommissionierung und Palettenwickeln geschult und ihre Leistung im ersten Monat von 85 auf 110 Einheiten pro Stunde gesteigert.",
          "Wöchentliche Stichprobeninventuren in 2 Gängen durchgeführt und vor der Jahresinventur falsch eingelagerte Ware im Wert von 18.000 $ gefunden.",
        ],
      },
      {
        title: "Lagerhelfer",
        bullets: [
          "8 bis 10 Trailer pro Schicht an der Annahmerampe entladen und jede Ladung mit dem Packschein abgeglichen.",
          "Ladefehler von 9 pro Monat auf 2 gesenkt, durch Beschriftung der Rampentore nach Tour und Kontrolle der Paletten vor dem Wickeln.",
        ],
      },
    ],
    education: [{ degree: "Zertifikat", field: "Logistik und Supply Chain" }],
    skills: [
      {
        label: "Lager",
        items: [
          "Kommissionierung",
          "Warenein- und -ausgang",
          "Stichprobeninventur",
          "Palettenwickeln",
        ],
      },
      {
        label: "Geräte",
        items: ["Frontstapler", "Schubmaststapler", "Hubwagen", "RF-Scanner"],
      },
      { label: "Systeme und Sicherheit", items: ["Manhattan WMS", "OSHA-Sicherheitsregeln"] },
    ],
    certifications: [
      { name: "Staplerfahrer-Schulung (Front- und Schubmaststapler)" },
      { name: "OSHA 10-Hour General Industry" },
    ],
  },
  lines: [
    {
      weak: "Zuständig für das Kommissionieren und Verpacken von Bestellungen.",
      strong:
        "Kommissionierung von 140 bis 160 Einheiten pro Stunde mit RF-Scanner bei 99,8 % Genauigkeit in einem Fulfillment-Center mit 600.000 Quadratfuß.",
    },
    {
      weak: "Half beim Entladen von LKWs.",
      strong:
        "8 bis 10 Trailer pro Schicht an der Annahmerampe entladen und jede Ladung mit dem Packschein abgeglichen.",
    },
    {
      weak: "Verantwortlich für Staplerarbeiten.",
      strong:
        "Bewegung von 60 bis 80 Paletten pro Schicht mit Schubmaststapler und Frontstapler, ohne Sicherheitsvorfall in 3 Jahren.",
    },
  ],
  skills: [{ label: "Lager" }, { label: "Geräte" }, { label: "Sicherheit" }],
  tips: [
    {
      title: "Nenne Leistung und Genauigkeit",
      text: "Einheiten oder Kartons pro Stunde, Genauigkeit, Trailer pro Schicht. Lager messen das täglich, und eine Schichtleitung liest es zuerst.",
    },
    {
      title: "Nenne die Geräte",
      text: "Frontstapler, Schubmaststapler, Kommissionierstapler, Hubwagen, RF-Scanner, das WMS. Sag, auf welchen du geschult bist, denn ein Standort braucht oft ein bestimmtes Gerät.",
    },
    {
      title: "Fass deine Sicherheitsbilanz in Zahlen",
      text: "Monate oder Jahre ohne Unfall, Audits ohne Befund, ein Platz im Sicherheitsausschuss. In den USA gelten im Lager die OSHA-Regeln, und Arbeitgeber achten auf eine saubere Bilanz.",
    },
  ],
  mistakes: [
    {
      title: "„Kann 50 Pfund heben“",
      text: "Das ist eine Zeile aus der Stellenanzeige, keine Leistung. Wenn die Anzeige es verlangt, sag es einmal in der Zusammenfassung und nutze die Stichpunkte für Ergebnisse.",
    },
    {
      title: "Die Staplerschulung „Führerschein“ nennen",
      text: "In den USA gibt es keinen staatlichen Staplerschein: Nach den OSHA-Regeln schult und prüft dich dein Arbeitgeber für jeden Gerätetyp. Nenne die Geräte, wer dich geschult hat, und das Jahr.",
    },
    {
      title: "Zeitarbeit weglassen",
      text: "Einsätze über eine Zeitarbeitsfirma zählen. Nenne die Agentur mit den Standorten, an denen du gearbeitet hast, und den Leistungswerten dort.",
    },
  ],
  faq: [
    {
      question: "Was gehört in einen Lebenslauf als Lagermitarbeiter?",
      answer:
        "Die Art des Lagers, deine Pick- oder Ladeleistung, Genauigkeit, die Geräte und Scanner, die du genutzt hast, mögliche Schichten und Überstunden und deine Sicherheitsbilanz.",
    },
    {
      question: "Brauche ich einen Staplerschein, um im Lager zu arbeiten?",
      answer:
        "Nicht für jede Stelle, aber um einen Stapler zu fahren, brauchst du eine Schulung. In den USA muss dich dein Arbeitgeber nach den OSHA-Regeln schulen und prüfen und mindestens alle 3 Jahre erneut beurteilen. Viele Lager schulen neue Leute vor Ort.",
    },
    {
      question: "Wie steige ich als Lagermitarbeiter auf?",
      answer:
        "Zeig Vorarbeiter-Aufgaben: neue Kollegen anlernen, Stichprobeninventuren, Bestandskontrolle, Vertretung an Rampe oder Versand. Zahlen zu Leistung, Genauigkeit und Sicherheit begründen eine Rolle als Vorarbeiter.",
    },
  ],
};
