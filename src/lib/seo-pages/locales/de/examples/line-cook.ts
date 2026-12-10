import type { ExampleWords } from "../../../examples";

export const lineCook: ExampleWords<"line-cook"> = {
  role: "Koch",
  card: "Gedecke, Bonzeiten und Wareneinsatz, von der Vorbereitung bis zum Grillposten.",
  description:
    "Lebenslauf-Beispiel für Köche mit Zeilen zu Gedecken, Bonzeiten und Lebensmittelverlusten, dazu gefragte Posten-, Messer- und Hygienekenntnisse.",
  intro:
    "Ein Küchenchef will aus dem Lebenslauf eines Kochs drei Dinge erfahren: welche Posten du führen kannst, wie viel Volumen du schaffst und ob du Wareneinsatz und Hygiene ernst nimmst. Dieses Beispiel beantwortet jedes mit einer Zahl, von Vorbereitung und Fritteuse bis zum Grillposten an einem Abend mit 180 Gedecken.",
  person:
    "Victor ist erfunden: ein Koch mit 6 Jahren in zwei Restaurants in Tulsa, heute auf Grill und Sauté. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als Koch",
    basics: {
      headline: "Koch, Posten Grill und Sauté",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Koch mit 6 Jahren in Küchen mit hohem Volumen, heute auf Grill und Sauté bei einem Abendservice mit 180 Gedecken. Hält die Bons auch an vollen Abenden im Fluss, richtet nach Rezeptur an und behält Verluste und Temperaturen genau im Blick.",
    experience: [
      {
        title: "Koch, Posten Grill und Sauté",
        bullets: [
          "Führung des Grillpostens bei einem Abendservice mit 180 Gedecken, mit Bonzeiten unter 14 Minuten freitags und samstags abends.",
          "Proteinverluste um 18 % gesenkt, mit einer Bestandsliste auf Basis von 6 Wochen Verkaufsdaten für jeden Wochentag.",
          "5 neue Köche in Grilltemperaturen, Anrichteplänen und Allergen-Bons geschult; alle führten den Posten nach unter 4 Wochen allein.",
          "Temperaturen von Kühlräumen und Warmhaltung alle 2 Stunden protokolliert, ohne Beanstandung in 3 Hygienekontrollen des Countys.",
        ],
      },
      {
        title: "Commis, Vorbereitung und Fritteuse",
        bullets: [
          "40 bis 60 Mise-en-place-Positionen jeden Morgen nach Tagesliste vorbereitet, von Saucen bis zu 30 Pfund handgeschnittenen Pommes.",
          "Fritteuse, Salate und Pass an unterbesetzten Abenden übernommen, mit bis zu 3 Posten in einer Schicht.",
        ],
      },
    ],
    education: [{ degree: "Zertifikat", field: "Kochkunst" }],
    skills: [
      {
        label: "Küche",
        items: ["Grill", "Sauté", "Speisenzubereitung", "Messertechnik", "Anrichten"],
      },
      { label: "Hygiene", items: ["Lebensmittelhygiene", "HACCP", "Allergenmanagement"] },
      { label: "Küchenorganisation", items: ["Bestandslisten", "Bestandsmanagement"] },
      { label: "Sprachen", items: ["Spanisch", "Englisch"] },
    ],
    certifications: [{ name: "ServSafe Food Protection Manager" }],
  },
  lines: [
    {
      weak: "Verantwortlich für den Grillposten.",
      strong:
        "Führung des Grillpostens bei einem Abendservice mit 180 Gedecken, mit Bonzeiten unter 14 Minuten freitags und samstags abends.",
    },
    {
      weak: "Half morgens bei der Vorbereitung.",
      strong:
        "40 bis 60 Mise-en-place-Positionen jeden Morgen nach Tagesliste vorbereitet, von Saucen bis zu 30 Pfund handgeschnittenen Pommes.",
    },
    {
      weak: "Mitarbeit an der Reduzierung von Lebensmittelabfällen.",
      strong:
        "Proteinverluste um 18 % gesenkt, mit einer Bestandsliste auf Basis von 6 Wochen Verkaufsdaten für jeden Wochentag.",
    },
  ],
  skills: [{ label: "Küche" }, { label: "Hygiene" }, { label: "Küchenorganisation" }],
  tips: [
    {
      title: "Nenne deine Posten",
      text: "Grill, Sauté, Fritteuse, Garde-Manger, Vorbereitung. Ein Küchenchef, der für einen bestimmten Posten sucht, will ihn weit oben in deinem Lebenslauf sehen.",
    },
    {
      title: "Nenne Volumen und Bonzeiten",
      text: "Gedecke pro Abend und wie schnell dein Posten mitgehalten hat, sagen einem Küchenchef mehr als eine Beschreibung der Speisekarte.",
    },
    {
      title: "Zeig, dass dir Wareneinsatz und Hygiene wichtig sind",
      text: "Gesenkte Verluste, Bestandslisten, Temperaturprotokolle, Kontrollen ohne Beanstandung. Genau diese Arbeit bringt einen Koch näher an den Sous-Chef.",
    },
  ],
  mistakes: [
    {
      title: "„Belastbar in einer hektischen Küche“",
      text: "Jede Küche ist hektisch, und jeder Koch schreibt es. Deine Gedecke pro Abend und deine Bonzeiten belegen es.",
    },
    {
      title: "Die Speisekarte abschreiben",
      text: "Eine Liste von Gerichten zeigt nicht deinen Anteil. Sag, welchen Posten du geführt hast und wie viele Teller rausgingen.",
    },
    {
      title: "Die Hygieneschulung weglassen",
      text: "In den USA verlangen viele Bundesstaaten und Countys eine Schulung im Umgang mit Lebensmitteln, und viele Küchen wollen für Postenchefs ein Manager-Zertifikat. Nenne deinen Nachweis mit Jahr.",
    },
  ],
  faq: [
    {
      question: "Was gehört in einen Lebenslauf als Koch?",
      answer:
        "Die Küchen und ihr Stil, die Posten, die du geführt hast, Gedecke pro Service, Bonzeiten, Vorbereitung und deine Hygieneschulung.",
    },
    {
      question: "Brauchen Köche eine Food Handler Card?",
      answer:
        "In den USA in vielen Bundesstaaten und Countys ja, meist innerhalb einer festen Frist nach der Einstellung. Die Regeln unterscheiden sich, also frag beim örtlichen Gesundheitsamt nach. ServSafe-Zertifikate sind weit anerkannt.",
    },
    {
      question: "Wie werde ich vom Koch zum Sous-Chef?",
      answer:
        "Zeig die Führungsarbeit, die du schon machst: Köche anlernen, bestellen, Vorbereitungslisten, Ergebnisse bei Verlusten und Kosten, die Linie führen, wenn der Küchenchef fehlt. Nenne zu jedem eine Zahl.",
    },
  ],
};
