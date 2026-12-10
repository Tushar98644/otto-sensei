import type { ExampleWords } from "../../../examples";

export const truckDriver: ExampleWords<"truck-driver"> = {
  role: "LKW-Fahrer",
  card: "Meilen, Pünktlichkeit und eine saubere Bilanz, von der Auslieferung bis zum Regionalverkehr mit Klasse A.",
  description:
    "Lebenslauf-Beispiel für LKW-Fahrer mit Zeilen zu Meilen, pünktlicher Zustellung und Sicherheit, dazu CDL, Zusatzberechtigungen und DOT-Regeln.",
  intro:
    "Speditionen stellen Fahrer nach wenigen Fakten ein: Führerscheinklasse und Zusatzberechtigungen, Jahre und Meilen, Fracht und Touren und eine saubere Bilanz. Ein Fahrer-Lebenslauf, der diese Fakten gleich vorne nennt, erspart dem Recruiter einen Anruf. Dieses Beispiel führt von der lokalen Auslieferung mit Klasse B zum Regionalverkehr mit Klasse A.",
  person:
    "Curtis ist erfunden: ein Fahrer mit CDL Klasse A und 8 Jahren in lokaler Auslieferung und regionalem Frachtverkehr, mit Sitz in Toledo. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als LKW-Fahrer",
    basics: {
      headline: "LKW-Fahrer mit CDL Klasse A, Zusatzberechtigungen Gefahrgut und Tank",
    },
    summary:
      "LKW-Fahrer mit CDL Klasse A, 8 Jahren und 650.000 Meilen in lokaler Auslieferung und regionalem Trockenfrachtverkehr. Plant jede Tour nach den Lenk- und Ruhezeiten, prüft jede Ladung und hält eine saubere Bilanz.",
    experience: [
      {
        title: "LKW-Fahrer mit CDL Klasse A, Regionalverkehr",
        bullets: [
          "2.300 bis 2.600 Meilen pro Woche auf regionalen Kofferauflieger-Touren durch 5 Bundesstaaten im Mittleren Westen, jedes Wochenende zu Hause.",
          "98,6 % der Ladungen in 2 Jahren pünktlich zugestellt, durch Planung der Tank- und Ruhestopps nach den Lenkzeitgrenzen vor jeder Tour.",
          "560.000 Meilen ohne Unfall oder Verkehrsverstoß gefahren, mit vollständiger Fahrzeugkontrolle vor und nach jedem Arbeitstag.",
          "Verbrauch von 6,9 auf 7,6 Meilen pro Gallone verbessert, durch weniger Leerlauf und Tempomat auf freier Strecke.",
        ],
      },
      {
        title: "Auslieferungsfahrer, Klasse B",
        bullets: [
          "12 bis 18 Stopps pro Tag mit einem Klasse-B-Solo-LKW gefahren und Haushaltsgeräte und Möbel mit Schadensmeldungen unter 0,5 % der Aufträge geliefert.",
          "4 neue Fahrer in Ladebordwand-Sicherheit und Lieferpapieren geschult; keiner hatte im ersten Monat eine Schadensmeldung.",
        ],
      },
    ],
    education: [{ degree: "Zertifikat", field: "Ausbildung für CDL Klasse A" }],
    skills: [
      {
        label: "Fahren",
        items: [
          "Defensives Fahren",
          "Abfahrtskontrolle",
          "Tourenplanung",
          "Rangieren und Andocken",
        ],
      },
      {
        label: "Vorschriften",
        items: [
          "DOT-Vorschriften",
          "Lenk- und Ruhezeiten",
          "Elektronische Fahrtenschreiber (ELD)",
          "Gefahrgut",
        ],
      },
      { label: "Fracht", items: ["Kofferauflieger", "Tankwagen", "Auslieferung mit Ladebordwand"] },
    ],
    certifications: [
      { name: "Commercial Driver's License (CDL) Klasse A, Zusatzberechtigungen H und N" },
      { name: "DOT-Gesundheitszeugnis" },
    ],
  },
  lines: [
    {
      weak: "Verantwortlich für die pünktliche Zustellung der Fracht.",
      strong:
        "98,6 % der Ladungen in 2 Jahren pünktlich zugestellt, durch Planung der Tank- und Ruhestopps nach den Lenkzeitgrenzen vor jeder Tour.",
    },
    {
      weak: "Zuständig für Kraftstoff und Tourenplanung.",
      strong:
        "Verbrauch von 6,9 auf 7,6 Meilen pro Gallone verbessert, durch weniger Leerlauf und Tempomat auf freier Strecke.",
    },
    {
      weak: "Mitarbeit bei lokalen Auslieferungen.",
      strong:
        "12 bis 18 Stopps pro Tag mit einem Klasse-B-Solo-LKW gefahren und Haushaltsgeräte und Möbel mit Schadensmeldungen unter 0,5 % der Aufträge geliefert.",
    },
  ],
  skills: [{ label: "Führerschein" }, { label: "Fahren und Sicherheit" }, { label: "Fracht" }],
  tips: [
    {
      title: "Setz Führerschein und Zusatzberechtigungen nach oben",
      text: "Klasse, Zusatzberechtigungen wie H, N, T oder X und alle Einschränkungen. Recruiter filtern zuerst danach, also nenne sie in deiner Überschrift und im Führerscheinabschnitt.",
    },
    {
      title: "Nenne Meilen und Sicherheitsbilanz",
      text: "Gefahrene Meilen, Jahre ohne Unfall, Pünktlichkeitsquote, Straßenkontrollen ohne Befund. Speditionen prüfen deine Fahrhistorie ohnehin, also lass den Lebenslauf sie zuerst erzählen.",
    },
    {
      title: "Nenne Fracht und Touren",
      text: "Trockenfracht, Kühlfracht, Pritsche oder Tank; lokal, regional oder Fernverkehr. Richte dich nach der Anzeige: Eine regionale Kühlfracht-Stelle will regionale Kühlfracht-Erfahrung sehen.",
    },
  ],
  mistakes: [
    {
      title: "„Sicherer und zuverlässiger Fahrer“",
      text: "Das schreibt jeder Fahrer. Unfallfreie Meilen und eine Pünktlichkeitsquote belegen es.",
    },
    {
      title: "Lücken ohne ein Wort",
      text: "Speditionen schauen genau auf Lücken zwischen Fahrerjobs. Eine kurze Zeile, etwa Ausbildung, Familienzeit oder ein lokaler Job ohne Fahren, beantwortet die Frage.",
    },
    {
      title: "Ein abgelaufenes Gesundheitszeugnis angeben",
      text: "Das DOT-Gesundheitszeugnis gilt bis zu 2 Jahre, und manche Fahrer bekommen eins mit kürzerer Laufzeit. Halte deins aktuell und nenne das Ablaufdatum, wenn die Anzeige danach fragt.",
    },
  ],
  faq: [
    {
      question: "Was gehört in einen Lebenslauf als LKW-Fahrer?",
      answer:
        "Deine CDL-Klasse und Zusatzberechtigungen, Jahre und Meilen, Fracht- und Tourenarten, Pünktlichkeit und Sicherheitsbilanz sowie der Stand deines DOT-Gesundheitszeugnisses.",
    },
    {
      question: "Was brauche ich für eine CDL Klasse A?",
      answer:
        "In den USA: eine Lernerlaubnis für Berufsfahrer, die Grundausbildung bei einem Anbieter im Register der FMCSA, ein DOT-Gesundheitszeugnis und eine bestandene praktische Prüfung. Die meisten Bundesstaaten erteilen die Fahrerlaubnis ab 18 für Fahrten innerhalb des Staats, für Fahrten über Staatsgrenzen musst du 21 sein.",
    },
    {
      question: "Soll ich jede Spedition angeben, für die ich gefahren bin?",
      answer:
        "Bewerbungsbögen von Speditionen fragen nach bis zu 10 Jahren Berufsfahrer-Tätigkeit, also sollte dein Lebenslauf zu dieser Liste passen. Wird sie lang, fasse kurze Jobs in einer Zeile zusammen.",
    },
  ],
};
