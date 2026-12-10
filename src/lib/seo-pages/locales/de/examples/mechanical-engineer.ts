import type { ExampleWords } from "../../../examples";

export const mechanicalEngineer: ExampleWords<"mechanical-engineer"> = {
  role: "Maschinenbauingenieur",
  card: "Bauteile konstruiert, Kosten gesenkt und Ausfälle gelöst, vom CAD-Modell bis zur Serie.",
  description:
    "Lebenslauf-Beispiel für Maschinenbauingenieure mit Zahlen zu Konstruktion, Berechnung und Kosten, dazu die gefragten CAD-, FEM- und GD&T-Kenntnisse.",
  intro:
    "Der Lebenslauf eines Maschinenbauingenieurs liest sich oft wie eine Softwareliste: SolidWorks, Ansys, MATLAB. Wer einstellt, will sehen, was du damit gebaut hast. Dieses Beispiel begleitet Bauteile vom Modell bis zur Serie und misst jedes in Kosten, Gewicht, Testzeit und gelösten Ausfällen.",
  person:
    "Erin ist erfunden: eine Maschinenbauingenieurin mit 7 Jahren, zuerst in der Konstruktion von Bürostühlen, dann von Industrieförderanlagen in Grand Rapids. Namen, Unternehmen und Zahlen sind ausgedacht.",
  resume: {
    title: "Lebenslauf als Maschinenbauingenieurin",
    basics: {
      headline: "Senior-Maschinenbauingenieurin",
      links: [{ label: "LinkedIn" }],
    },
    summary:
      "Maschinenbauingenieurin mit 7 Jahren, die Möbel- und Förderbauteile von der ersten Skizze bis in die Serie bringt. Konstruiert in SolidWorks, prüft die Arbeit mit FEM und Testdaten und stimmt sich mit der Fertigung ab, damit Teile einfach herzustellen sind.",
    experience: [
      {
        title: "Senior-Maschinenbauingenieurin",
        bullets: [
          "Antriebshalterung eines Förderers in SolidWorks neu konstruiert und dadurch die Teilezahl von 14 auf 8 und die Stückkosten um 46 $ bei 2.400 Einheiten pro Jahr gesenkt.",
          "Neuen Rahmen per FEM in Ansys berechnet und 12 % Stahlgewicht eingespart, bei einem Sicherheitsfaktor von 2,5 unter Volllast.",
          "Ursachenanalyse zu Lagerausfällen bei 3 Kunden geleitet; eine geänderte Wellentoleranz beendete die Garantiefälle innerhalb von 2 Quartalen.",
          "GD&T für 120 Zeichnungen gemeinsam mit der mechanischen Fertigung festgelegt und die Erstmusterablehnungen so von 9 % auf 2 % gesenkt.",
        ],
      },
      {
        title: "Konstruktionsingenieurin Maschinenbau",
        bullets: [
          "Neigemechanik für eine Bürostuhlreihe konstruiert, die im ersten Jahr 40.000 Mal verkauft wurde, von der Skizze bis zur Serie in 11 Monaten.",
          "MATLAB-Modell zur Ermüdung der Sitzfedern aufgebaut, das die physischen Testrunden von 6 auf 3 senkte und 5 Wochen pro Produktstart sparte.",
        ],
      },
    ],
    education: [{ degree: "B.S.", field: "Maschinenbau" }],
    skills: [
      {
        label: "Konstruktion",
        items: [
          "SolidWorks",
          "AutoCAD",
          "GD&T",
          "Toleranzketten",
          "Fertigungsgerechte Konstruktion",
        ],
      },
      { label: "Berechnung", items: ["FEM", "Ansys", "MATLAB", "Ursachenanalyse"] },
      { label: "Fertigung", items: ["Prototypenbau", "Lean", "Six Sigma"] },
    ],
    certifications: [{ name: "Certified SOLIDWORKS Professional (CSWP)" }],
  },
  lines: [
    {
      weak: "Verantwortlich für die Konstruktion von Förderbauteilen.",
      strong:
        "Antriebshalterung eines Förderers in SolidWorks neu konstruiert und dadurch die Teilezahl von 14 auf 8 und die Stückkosten um 46 $ bei 2.400 Einheiten pro Jahr gesenkt.",
    },
    {
      weak: "FEM-Berechnungen für neue Konstruktionen durchgeführt.",
      strong:
        "Neuen Rahmen per FEM in Ansys berechnet und 12 % Stahlgewicht eingespart, bei einem Sicherheitsfaktor von 2,5 unter Volllast.",
    },
    {
      weak: "Mitarbeit an Ursachenanalysen für Feldausfälle.",
      strong:
        "Ursachenanalyse zu Lagerausfällen bei 3 Kunden geleitet; eine geänderte Wellentoleranz beendete die Garantiefälle innerhalb von 2 Quartalen.",
    },
  ],
  skills: [{ label: "CAD und Zeichnungen" }, { label: "Berechnung" }, { label: "Fertigung" }],
  tips: [
    {
      title: "Zeig das Bauteil, nicht die Software",
      text: "Nenne, was du konstruiert hast, wofür es dient und wo es gelandet ist. Eine Werkzeugliste ist leicht kopiert, eine günstigere Halterung, die tausendfach gebaut wurde, nicht.",
    },
    {
      title: "Gib jeder Konstruktion ein Ergebnis",
      text: "Stückkosten, Gewicht, Teilezahl, Testzeit, Garantiefälle, Ausschussquote. Wähle, was für dieses Bauteil am meisten zählte, und nenne vorher und nachher.",
    },
    {
      title: "FE oder PE angeben, wo es passt",
      text: "Beratung, Gebäudetechnik und Bauprojekte verlangen oft eine PE-Lizenz, viele Stellen in der Produktentwicklung dagegen nicht. Hast du die FE-Prüfung bestanden oder eine PE-Lizenz, gib sie mit Bundesstaat und Jahr an.",
    },
  ],
  mistakes: [
    {
      title: "Eine Wand aus Tools",
      text: "Zehn CAD- und Berechnungsprogramme hintereinander sagen wenig. Fang mit denen an, die die Anzeige nennt, und zeig sie in deinen Stichpunkten im Einsatz.",
    },
    {
      title: "Studienprojekte vor echten Projekten",
      text: "Nach ein paar Berufsjahren passt die Abschlussarbeit in eine Zeile oder fällt weg. Setz Bauteile, die in Serie gingen, und gelöste Ausfälle nach vorn.",
    },
    {
      title: "Die Fertigung weglassen",
      text: "Eine Konstruktion, die schwer zu bauen ist, kostet Geld. Wenn du mit Zerspanern, Lieferanten oder der Linie ein Teil einfacher herstellbar gemacht hast, sag, was sich geändert hat.",
    },
  ],
  faq: [
    {
      question: "Was gehört in einen Lebenslauf als Maschinenbauingenieur?",
      answer:
        "Die Bauteile oder Systeme, die du konstruiert hast, die CAD- und Berechnungstools dafür, Ergebnisse bei Kosten, Gewicht oder Ausfällen, dein Abschluss und jede FE-, PE- oder CAD-Zertifizierung.",
    },
    {
      question: "Soll ich meinem Lebenslauf im Maschinenbau ein Portfolio beilegen?",
      answer:
        "Ein Link zu einem kurzen Portfolio mit Renderings, Zeichnungen oder Testfotos kann helfen, solange du nur zeigst, was du teilen darfst. Frag deinen Arbeitgeber, bevor du seine Konstruktionen verwendest.",
    },
    {
      question: "Wie zeige ich Konstruktionsarbeit, die unter eine Geheimhaltung fällt?",
      answer:
        "Beschreib das Bauteil über seine Aufgabe statt über seinen Namen, etwa „eine Antriebshalterung für einen Förderer“, und gib Zahlen als Prozent oder Spannen an, wenn die genauen Werte vertraulich sind.",
    },
  ],
};
